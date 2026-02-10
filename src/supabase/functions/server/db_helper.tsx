/**
 * Database Helper - Custom wrapper to ensure correct schema usage
 * This file works around schema access issues by providing direct database access
 */

import { createClient } from "npm:@supabase/supabase-js@2";

// Create a dedicated client with explicit public schema configuration
const getClient = () => {
  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const supabaseServiceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  
  if (!supabaseUrl || !supabaseServiceRoleKey) {
    throw new Error('Missing Supabase credentials');
  }

  return createClient(supabaseUrl, supabaseServiceRoleKey, {
    db: {
      schema: 'public'
    },
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  });
};

const TABLE_NAME = 'kv_store_0b1f4071';

/**
 * Set a key-value pair in the database
 */
export const setKV = async (key: string, value: any): Promise<void> => {
  const client = getClient();
  
  const { error } = await client
    .from(TABLE_NAME)
    .upsert({
      key,
      value
    });
  
  if (error) {
    console.error('DB Helper - Set error:', error);
    throw new Error(`Failed to set key ${key}: ${error.message}`);
  }
};

/**
 * Get a value by key
 */
export const getKV = async (key: string): Promise<any> => {
  const client = getClient();
  
  const { data, error } = await client
    .from(TABLE_NAME)
    .select('value')
    .eq('key', key)
    .maybeSingle();
  
  if (error) {
    console.error('DB Helper - Get error:', error);
    throw new Error(`Failed to get key ${key}: ${error.message}`);
  }
  
  return data?.value;
};

/**
 * Delete a key
 */
export const deleteKV = async (key: string): Promise<void> => {
  const client = getClient();
  
  const { error } = await client
    .from(TABLE_NAME)
    .delete()
    .eq('key', key);
  
  if (error) {
    console.error('DB Helper - Delete error:', error);
    throw new Error(`Failed to delete key ${key}: ${error.message}`);
  }
};

/**
 * Get multiple values by keys
 */
export const getMultipleKV = async (keys: string[]): Promise<any[]> => {
  const client = getClient();
  
  const { data, error } = await client
    .from(TABLE_NAME)
    .select('value')
    .in('key', keys);
  
  if (error) {
    console.error('DB Helper - Get multiple error:', error);
    throw new Error(`Failed to get keys: ${error.message}`);
  }
  
  return data?.map((d) => d.value) ?? [];
};

/**
 * Set multiple key-value pairs
 */
export const setMultipleKV = async (keys: string[], values: any[]): Promise<void> => {
  const client = getClient();
  
  const records = keys.map((k, i) => ({ key: k, value: values[i] }));
  
  const { error } = await client
    .from(TABLE_NAME)
    .upsert(records);
  
  if (error) {
    console.error('DB Helper - Set multiple error:', error);
    throw new Error(`Failed to set multiple keys: ${error.message}`);
  }
};

/**
 * Get values by key prefix
 */
export const getByPrefixKV = async (prefix: string): Promise<any[]> => {
  const client = getClient();
  
  const { data, error } = await client
    .from(TABLE_NAME)
    .select('key, value')
    .like('key', `${prefix}%`);
  
  if (error) {
    console.error('DB Helper - Get by prefix error:', error);
    throw new Error(`Failed to get keys by prefix ${prefix}: ${error.message}`);
  }
  
  return data?.map((d) => d.value) ?? [];
};

/**
 * Test database connection
 */
export const testConnection = async (): Promise<boolean> => {
  try {
    const client = getClient();
    const { error } = await client.from(TABLE_NAME).select('key').limit(1);
    
    if (error) {
      console.error('DB Helper - Connection test failed:', error);
      return false;
    }
    
    console.log('DB Helper - Connection test successful');
    return true;
  } catch (error) {
    console.error('DB Helper - Connection test exception:', error);
    return false;
  }
};
