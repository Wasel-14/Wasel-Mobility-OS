/**
 * Driver Earnings Guarantee Tracker
 * Shows founding driver progress toward 2,000 JOD guarantee
 */

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { Badge } from '../ui/badge';
import { Alert, AlertDescription } from '../ui/alert';
import { 
  DollarSign, 
  TrendingUp, 
  Target, 
  Clock, 
  CheckCircle2,
  AlertTriangle,
  Trophy,
  Zap
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { projectId, publicAnonKey } from '../../utils/supabase/info';
import { isFeatureEnabled, getFeatureValue } from '../../utils/featureFlags';

const API_BASE = `https://${projectId}.supabase.co/functions/v1/make-server-0b1f4071`;

interface GuaranteeData {
  eligible: boolean;
  driver_id: string;
  guarantee_amount: number;
  trips_completed: number;
  trips_required: number;
  trips_progress: number;
  actual_earnings: number;
  payout_needed: number;
  guarantee_triggers: boolean;
  enrolled_at: string;
  expires_at: string;
  days_remaining: number;
  reason?: string;
}

export function EarningsGuaranteeTracker() {
  const { user, session } = useAuth();
  const [data, setData] = useState<GuaranteeData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const guaranteeEnabled = isFeatureEnabled('ENABLE_DRIVER_GUARANTEE');
  const guaranteeConfig = getFeatureValue<{ amount: number; trips_required: number }>('ENABLE_DRIVER_GUARANTEE');

  useEffect(() => {
    if (user?.id && guaranteeEnabled) {
      fetchGuaranteeData();
    } else {
      setLoading(false);
    }
  }, [user?.id, guaranteeEnabled]);

  const fetchGuaranteeData = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `${API_BASE}/earnings-guarantee/eligibility/${user?.id}`,
        {
          headers: {
            'Authorization': `Bearer ${session?.access_token || publicAnonKey}`,
          },
        }
      );

      const result = await response.json();
      
      if (response.ok) {
        setData(result);
      } else {
        setError(result.error || 'Failed to fetch guarantee data');
      }
    } catch (err) {
      console.error('Error fetching guarantee data:', err);
      setError('Unable to load guarantee information');
    } finally {
      setLoading(false);
    }
  };

  if (!guaranteeEnabled) {
    return null; // Program not active
  }

  if (loading) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <div className="animate-spin w-8 h-8 border-4 border-teal-600 border-t-transparent rounded-full mx-auto" />
          <p className="text-muted-foreground mt-4">Loading guarantee info...</p>
        </CardContent>
      </Card>
    );
  }

  if (error || !data?.eligible) {
    return (
      <Card className="border-orange-200 bg-orange-50/50 dark:bg-orange-900/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-orange-700 dark:text-orange-400">
            <AlertTriangle className="w-5 h-5" />
            Not Enrolled in Guarantee Program
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">
            {data?.reason || error || 'You are not currently enrolled in the founding driver guarantee program.'}
          </p>
          <Button variant="outline" size="sm">
            Contact Support
          </Button>
        </CardContent>
      </Card>
    );
  }

  const tripsRemaining = data.trips_required - data.trips_completed;
  const earningsGap = data.guarantee_amount - data.actual_earnings;
  const isQualified = data.guarantee_triggers;
  const daysLeft = data.days_remaining;
  const urgency = daysLeft <= 7 ? 'critical' : daysLeft <= 14 ? 'warning' : 'normal';

  return (
    <div className="space-y-6">
      {/* Hero Card */}
      <Card className="bg-gradient-to-br from-teal-500 to-blue-500 text-white border-0 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24" />
        
        <CardHeader className="relative z-10">
          <div className="flex items-center justify-between mb-2">
            <Badge variant="secondary" className="bg-white/20 hover:bg-white/30">
              Founding Driver Program
            </Badge>
            <Trophy className="w-6 h-6 opacity-80" />
          </div>
          <CardTitle className="text-3xl font-bold">
            {data.guarantee_amount.toLocaleString()} JOD Guarantee
          </CardTitle>
          <CardDescription className="text-white/80">
            Complete {data.trips_required} trips this month and earn a guaranteed minimum
          </CardDescription>
        </CardHeader>
        
        <CardContent className="relative z-10">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-sm opacity-80 mb-1">Current Earnings</div>
              <div className="text-2xl font-bold">
                {data.actual_earnings.toFixed(2)} JOD
              </div>
            </div>
            <div>
              <div className="text-sm opacity-80 mb-1">Potential Bonus</div>
              <div className="text-2xl font-bold text-yellow-300">
                {Math.max(0, earningsGap).toFixed(2)} JOD
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Progress Tracking */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5" />
            Trip Progress
          </CardTitle>
          <CardDescription>
            {isQualified 
              ? '🎉 Congratulations! You\'ve completed the requirement!' 
              : `Complete ${tripsRemaining} more trip${tripsRemaining !== 1 ? 's' : ''} to unlock your guarantee`
            }
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Trips Completed</span>
              <span className="text-2xl font-bold text-teal-600">
                {data.trips_completed} / {data.trips_required}
              </span>
            </div>
            <Progress 
              value={data.trips_progress} 
              className="h-4"
            />
            <div className="text-xs text-muted-foreground mt-1 text-right">
              {data.trips_progress.toFixed(0)}% Complete
            </div>
          </div>

          {isQualified ? (
            <Alert className="bg-green-50 dark:bg-green-900/20 border-green-500">
              <CheckCircle2 className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-700 dark:text-green-400">
                <strong>Requirement Met!</strong> You've completed {data.trips_completed} trips. 
                {data.payout_needed > 0 
                  ? ` You'll receive a bonus payout of ${data.payout_needed.toFixed(2)} JOD to reach your ${data.guarantee_amount} JOD guarantee.`
                  : ` You've exceeded the guarantee and earned ${data.actual_earnings.toFixed(2)} JOD!`
                }
              </AlertDescription>
            </Alert>
          ) : (
            <div className="grid grid-cols-3 gap-4 p-4 bg-muted rounded-lg">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{tripsRemaining}</div>
                <div className="text-xs text-muted-foreground">Trips Left</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {(tripsRemaining / daysLeft).toFixed(1)}
                </div>
                <div className="text-xs text-muted-foreground">Per Day Needed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">{daysLeft}</div>
                <div className="text-xs text-muted-foreground">Days Left</div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Time Remaining Alert */}
      {!isQualified && (
        <Card className={`border-2 ${
          urgency === 'critical' 
            ? 'border-red-500 bg-red-50/50 dark:bg-red-900/10' 
            : urgency === 'warning'
            ? 'border-orange-500 bg-orange-50/50 dark:bg-orange-900/10'
            : 'border-blue-500 bg-blue-50/50 dark:bg-blue-900/10'
        }`}>
          <CardContent className="py-4">
            <div className="flex items-start gap-3">
              <div className={`${
                urgency === 'critical' ? 'text-red-600' :
                urgency === 'warning' ? 'text-orange-600' :
                'text-blue-600'
              }`}>
                <Clock className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold mb-1">
                  {urgency === 'critical' 
                    ? '⚠️ Urgent: Program Expires Soon!' 
                    : urgency === 'warning'
                    ? '⏰ Two Weeks Left!'
                    : '✨ Keep Up the Great Work!'
                  }
                </h4>
                <p className="text-sm text-muted-foreground">
                  {urgency === 'critical'
                    ? `Only ${daysLeft} days left to complete ${tripsRemaining} trips! Drive now to secure your guarantee.`
                    : urgency === 'warning'
                    ? `You have ${daysLeft} days to complete ${tripsRemaining} more trips. Stay consistent!`
                    : `You're on track! ${daysLeft} days remaining to complete ${tripsRemaining} trips.`
                  }
                </p>
                {urgency === 'critical' && (
                  <div className="mt-3">
                    <Button size="sm" className="bg-red-600 hover:bg-red-700">
                      <Zap className="w-4 h-4 mr-2" />
                      Go Online Now
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Earnings Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="w-5 h-5" />
            Earnings Breakdown
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between items-center pb-3 border-b">
            <span className="text-muted-foreground">Actual Earnings (85% commission)</span>
            <span className="text-lg font-semibold">{data.actual_earnings.toFixed(2)} JOD</span>
          </div>
          
          <div className="flex justify-between items-center pb-3 border-b">
            <span className="text-muted-foreground">Guarantee Amount</span>
            <span className="text-lg font-semibold">{data.guarantee_amount.toFixed(2)} JOD</span>
          </div>
          
          {data.payout_needed > 0 ? (
            <div className="flex justify-between items-center pt-3 bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
              <span className="font-semibold text-green-700 dark:text-green-400">
                Bonus Payout (if qualified)
              </span>
              <span className="text-2xl font-bold text-green-600">
                +{data.payout_needed.toFixed(2)} JOD
              </span>
            </div>
          ) : (
            <Alert className="bg-gradient-to-r from-teal-50 to-blue-50 dark:from-teal-900/20 dark:to-blue-900/20">
              <TrendingUp className="h-4 w-4 text-teal-600" />
              <AlertDescription className="text-teal-700 dark:text-teal-400">
                <strong>Exceeded Guarantee!</strong> You've already earned more than the {data.guarantee_amount} JOD guarantee. 
                Keep driving to maximize your income!
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Program Details */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium text-muted-foreground">Program Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Enrolled Date:</span>
            <span className="font-medium">
              {new Date(data.enrolled_at).toLocaleDateString()}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Expiry Date:</span>
            <span className="font-medium">
              {new Date(data.expires_at).toLocaleDateString()}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Days Remaining:</span>
            <span className={`font-bold ${
              urgency === 'critical' ? 'text-red-600' :
              urgency === 'warning' ? 'text-orange-600' :
              'text-green-600'
            }`}>
              {daysLeft} days
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Tips */}
      <Card className="bg-gradient-to-r from-teal-50 to-blue-50 dark:from-gray-800 dark:to-gray-700">
        <CardHeader>
          <CardTitle className="text-sm">💡 Pro Tips to Reach Your Goal</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>• Drive during peak hours (7-9am, 5-8pm) for more trip requests</li>
            <li>• Position yourself near universities and shopping malls</li>
            <li>• Maintain a high rating (4.8+) for priority matching</li>
            <li>• Enable notifications to never miss a ride request</li>
            <li>• Refer other drivers and earn 500 JOD per referral!</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
