import { createContext, useContext, useEffect, useState } from 'react';
import { User, Session, AuthChangeEvent } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured } from '../utils/supabase/client';
import { authAPI } from '../services/api';
import type { Database } from '../utils/supabase/database.types';

type Profile = Database['public']['Tables']['profiles']['Row'];

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  session: Session | null;
  loading: boolean;
  isBackendConnected: boolean;
  signUp: (email: string, password: string, fullName: string) => Promise<{ error: any }>;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signInWithGoogle: () => Promise<{ error: any }>;
  signInWithFacebook: () => Promise<{ error: any }>;
  signOut: () => Promise<void>;
  updateProfile: (updates: Partial<Profile>) => Promise<{ error: any }>;
  refreshProfile: () => Promise<void>;
  resetPassword: (email: string) => Promise<{ error: any }>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  profile: null,
  session: null,
  loading: true,
  isBackendConnected: false,
  signUp: async () => ({ error: null }),
  signIn: async () => ({ error: null }),
  signInWithGoogle: async () => ({ error: null }),
  signInWithFacebook: async () => ({ error: null }),
  signOut: async () => {},
  updateProfile: async () => ({ error: null }),
  refreshProfile: async () => {},
  resetPassword: async () => ({ error: null }),
});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  // Fetch user profile
  const fetchProfile = async () => {
    try {
      // Check if we have a session first before making API calls
      if (!supabase) {
        setProfile(null);
        return;
      }
      
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        setProfile(null);
        return;
      }

      const profileData = await authAPI.getProfile();
      // Wrap profile data in object if response contains { profile: ... }
      // authAPI.getProfile() returns the raw JSON. Server returns { profile: ... }.
      // Let's check api.ts. It calls response.json().
      // Server returns { profile }.
      setProfile(profileData?.profile || null);
    } catch (error) {
      // Only log if it's not an abort error or 404 (profile not found)
      if (error instanceof Error && error.name !== 'AbortError') {
        // Don't log if it's just "profile not found" - this is normal for new OAuth users
        if (!error.message.includes('Profile not found') && !error.message.includes('Failed to fetch profile')) {
          console.error('Error fetching profile:', error);
        }
      }
      setProfile(null);
    } finally {
      setLoading(false);
    }
  };

  // Initialize auth state
  useEffect(() => {
    // If Supabase is not configured, just set loading to false
    if (!isSupabaseConfigured || !supabase) {
      console.warn('Supabase not configured. Running in demo mode without backend.');
      setLoading(false);
      return;
    }

    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      console.log('Initial session check:', session ? 'Session found' : 'No session');
      setSession(session);
      setUser(session?.user ?? null);
      
      if (session?.user) {
        fetchProfile();
      } else {
        setLoading(false);
      }
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event: AuthChangeEvent, session: Session | null) => {
        console.log('Auth state changed:', event, session ? 'with session' : 'no session');
        
        setSession(session);
        setUser(session?.user ?? null);
        
        if (session?.user) {
          // For OAuth sign-ins, we need to ensure profile exists
          if (event === 'SIGNED_IN') {
            console.log('User signed in, checking/creating profile...');
            try {
              // Check if profile exists
              const { data: { session: currentSession } } = await supabase.auth.getSession();
              if (currentSession) {
                try {
                  const profileData = await authAPI.getProfile();
                  if (profileData?.profile) {
                    console.log('Profile found, loading...');
                    setProfile(profileData.profile);
                  } else {
                    throw new Error('No profile found');
                  }
                } catch (profileError: any) {
                  // Profile doesn't exist - create it for OAuth user
                  if (profileError.message.includes('Profile not found') || 
                      profileError.message.includes('Failed to fetch profile') ||
                      profileError.message.includes('404')) {
                    console.log('No profile found for OAuth user, creating one...');
                    
                    // Create profile for OAuth user
                    const userData = session.user.user_metadata;
                    const fullName = userData?.full_name || userData?.name || 'User';
                    const email = session.user.email || '';
                    
                    // Extract first and last name
                    const nameParts = fullName.split(' ');
                    const firstName = nameParts[0] || 'User';
                    const lastName = nameParts.slice(1).join(' ') || '';
                    
                    // Create profile via API
                    await authAPI.createProfile(session.user.id, email, firstName, lastName);
                    console.log('Profile created successfully');
                    
                    // Fetch the newly created profile
                    const newProfileData = await authAPI.getProfile();
                    setProfile(newProfileData?.profile || null);
                  } else {
                    throw profileError;
                  }
                }
              }
            } catch (error) {
              console.error('Error handling OAuth user profile:', error);
              setProfile(null);
            } finally {
              setLoading(false);
            }
          } else {
            await fetchProfile();
          }
        } else {
          setProfile(null);
          setLoading(false);
        }
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  // Sign up
  const signUp = async (email: string, password: string, fullName: string) => {
    if (!supabase) {
      return { error: new Error('Backend not configured. Please set up Supabase first.') };
    }

    try {
      console.log('SignUp: Starting signup process for:', email);
      
      // Split name for API
      const [firstName, ...rest] = fullName.split(' ');
      const lastName = rest.join(' ');
      
      console.log('SignUp: Calling authAPI.signUp');
      const result = await authAPI.signUp(email, password, firstName, lastName || '', '');
      
      console.log('SignUp: authAPI.signUp result:', result);
      
      if (result.success) {
        console.log('SignUp: Server created user, attempting auto-login');
        
        // Auto login after signup
        const { error: signInError } = await supabase.auth.signInWithPassword({
             email,
             password
        });
        
        if (signInError) {
          console.error('SignUp: Auto-login failed:', signInError);
          return { error: new Error('Account created but auto-login failed. Please login manually.') };
        }
        
        console.log('SignUp: Auto-login successful');
        return { error: null };
      }
      
      console.error('SignUp: Server returned success=false');
      return { error: new Error(result.error || 'Signup failed') };

    } catch (error: any) {
      console.error('SignUp: Exception caught:', error);
      
      // Handle specific error cases
      if (error instanceof Error) {
        if (error.message.includes('already been registered') || 
            error.message.includes('User already registered') ||
            error.message.includes('email address has already been registered')) {
          return { error: new Error('This email is already registered. Please login instead.') };
        }
        
        if (error.message.includes('fetch')) {
          return { error: new Error('Network error. Please check your internet connection and try again.') };
        }
        
        if (error.message.includes('CORS') || error.message.includes('blocked')) {
          return { error: new Error('Connection blocked. Please ensure Supabase is configured correctly.') };
        }
      }
      
      // Return the original error message if available
      return { error: error instanceof Error ? error : new Error('Signup failed. Please try again.') };
    }
  };

  // Sign in
  const signIn = async (email: string, password: string) => {
    if (!supabase) {
      return { error: new Error('Backend not configured. Please set up Supabase first.') };
    }

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) return { error };

      return { error: null };
    } catch (error) {
      console.error('Sign in error:', error);
      return { error };
    }
  };

  // Sign in with Google
  const signInWithGoogle = async () => {
    if (!supabase) {
      return { error: new Error('Backend not configured. Please set up Supabase first.') };
    }

    try {
      console.log('Initiating Google OAuth sign-in...');
      
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/`,
          queryParams: {
            access_type: 'offline',
            prompt: 'consent',
          },
        },
      });

      if (error) {
        console.error('Google OAuth error:', error);
        
        // Check for common errors
        if (error.message.includes('not enabled')) {
          return { 
            error: new Error('Google login is not enabled. Please configure it in your Supabase dashboard.') 
          };
        }
        
        if (error.message.includes('redirect')) {
          return { 
            error: new Error('Invalid redirect URL. Please check your Supabase configuration.') 
          };
        }
        
        return { error };
      }

      console.log('Google OAuth initiated successfully');
      return { error: null, data };
    } catch (error: any) {
      console.error('Google sign in exception:', error);
      return { 
        error: error instanceof Error ? error : new Error('Failed to initiate Google sign-in') 
      };
    }
  };

  // Sign in with Facebook
  const signInWithFacebook = async () => {
    if (!supabase) {
      return { error: new Error('Backend not configured. Please set up Supabase first.') };
    }

    try {
      console.log('Initiating Facebook OAuth sign-in...');
      
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'facebook',
        options: {
          redirectTo: `${window.location.origin}/`,
          scopes: 'email public_profile',
        },
      });

      if (error) {
        console.error('Facebook OAuth error:', error);
        
        // Check for common errors
        if (error.message.includes('not enabled')) {
          return { 
            error: new Error('Facebook login is not enabled. Please configure it in your Supabase dashboard.') 
          };
        }
        
        if (error.message.includes('redirect')) {
          return { 
            error: new Error('Invalid redirect URL. Please check your Supabase configuration.') 
          };
        }
        
        return { error };
      }

      console.log('Facebook OAuth initiated successfully');
      return { error: null, data };
    } catch (error: any) {
      console.error('Facebook sign in exception:', error);
      return { 
        error: error instanceof Error ? error : new Error('Failed to initiate Facebook sign-in') 
      };
    }
  };

  // Sign out
  const signOut = async () => {
    if (!supabase) return;

    try {
      await supabase.auth.signOut();
      setUser(null);
      setProfile(null);
      setSession(null);
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  // Update profile
  const updateProfile = async (updates: Partial<Profile>) => {
    if (!user) return { error: new Error('No user logged in') };
    if (!supabase) return { error: new Error('Backend not configured') };

    try {
      const result = await authAPI.updateProfile(updates);
      if (result.success) {
         await fetchProfile();
         return { error: null };
      }
      return { error: new Error('Failed to update profile') };
    } catch (error) {
      console.error('Update profile error:', error);
      return { error };
    }
  };

  // Refresh profile
  const refreshProfile = async () => {
    if (user) {
      await fetchProfile();
    }
  };

  // Reset password
  const resetPassword = async (email: string) => {
    if (!supabase) {
      return { error: new Error('Backend not configured. Please set up Supabase first.') };
    }

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/`,
      });
      if (error) return { error };
      return { error: null };
    } catch (error) {
      console.error('Reset password error:', error);
      return { error };
    }
  };

  const value = {
    user,
    profile,
    session,
    loading,
    isBackendConnected: isSupabaseConfigured,
    signUp,
    signIn,
    signInWithGoogle,
    signInWithFacebook,
    signOut,
    updateProfile,
    refreshProfile,
    resetPassword,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}