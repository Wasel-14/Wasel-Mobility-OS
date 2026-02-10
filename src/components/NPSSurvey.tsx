/**
 * NPS Survey System
 * Post-trip Net Promoter Score collection
 * Tracks NPS for launch dashboard (target: 50+)
 */

import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Card } from './ui/card';
import { toast } from 'sonner@2.0.3';
import { Star, ThumbsUp, ThumbsDown, Meh } from 'lucide-react';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { useAuth } from '../contexts/AuthContext';

const API_BASE = `https://${projectId}.supabase.co/functions/v1/make-server-0b1f4071`;

interface NPSSurveyProps {
  tripId: string;
  isOpen: boolean;
  onClose: () => void;
  onComplete?: () => void;
}

export function NPSSurvey({ tripId, isOpen, onClose, onComplete }: NPSSurveyProps) {
  const { user, session } = useAuth();
  const [step, setStep] = useState<'score' | 'reason' | 'complete'>('score');
  const [score, setScore] = useState<number | null>(null);
  const [reason, setReason] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleScoreSelect = (selectedScore: number) => {
    setScore(selectedScore);
    setStep('reason');
  };

  const handleSubmit = async () => {
    if (score === null) return;

    try {
      setSubmitting(true);

      const response = await fetch(`${API_BASE}/nps/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session?.access_token || publicAnonKey}`,
        },
        body: JSON.stringify({
          trip_id: tripId,
          user_id: user?.id,
          score,
          reason: reason.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit NPS survey');
      }

      toast.success('Thank you for your feedback!');
      setStep('complete');
      
      // Auto-close after 2 seconds
      setTimeout(() => {
        onClose();
        onComplete?.();
      }, 2000);
    } catch (error) {
      console.error('Error submitting NPS survey:', error);
      toast.error('Failed to submit survey. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSkip = () => {
    onClose();
    onComplete?.();
  };

  const getScoreCategory = (score: number): 'promoter' | 'passive' | 'detractor' => {
    if (score >= 9) return 'promoter';
    if (score >= 7) return 'passive';
    return 'detractor';
  };

  const getScoreCategoryInfo = () => {
    if (score === null) return null;
    
    const category = getScoreCategory(score);
    
    switch (category) {
      case 'promoter':
        return {
          icon: <ThumbsUp className="w-6 h-6 text-green-600" />,
          title: 'Awesome! Thank you! 🎉',
          message: 'We\'re thrilled you love Wassel!',
          color: 'from-green-500 to-emerald-500',
        };
      case 'passive':
        return {
          icon: <Meh className="w-6 h-6 text-orange-600" />,
          title: 'Thanks for your feedback',
          message: 'How can we make your experience better?',
          color: 'from-orange-500 to-amber-500',
        };
      case 'detractor':
        return {
          icon: <ThumbsDown className="w-6 h-6 text-red-600" />,
          title: 'We\'re sorry to hear that',
          message: 'Please tell us what went wrong so we can improve.',
          color: 'from-red-500 to-pink-500',
        };
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        {step === 'score' && (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl">How was your ride?</DialogTitle>
              <DialogDescription className="text-base">
                On a scale of 0-10, how likely are you to recommend Wassel to a friend or colleague?
              </DialogDescription>
            </DialogHeader>

            <div className="py-6">
              {/* Score Grid */}
              <div className="grid grid-cols-11 gap-2 mb-4">
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                  <button
                    key={num}
                    onClick={() => handleScoreSelect(num)}
                    className={`
                      aspect-square rounded-lg border-2 font-bold text-lg
                      transition-all duration-200 hover:scale-110
                      ${
                        num <= 6
                          ? 'border-red-300 hover:border-red-500 hover:bg-red-50 text-red-700'
                          : num <= 8
                          ? 'border-orange-300 hover:border-orange-500 hover:bg-orange-50 text-orange-700'
                          : 'border-green-300 hover:border-green-500 hover:bg-green-50 text-green-700'
                      }
                    `}
                  >
                    {num}
                  </button>
                ))}
              </div>

              {/* Labels */}
              <div className="flex justify-between text-xs text-muted-foreground px-1">
                <span>Not likely</span>
                <span>Very likely</span>
              </div>

              {/* Category Indicators */}
              <div className="grid grid-cols-3 gap-2 mt-6">
                <div className="text-center p-3 rounded-lg bg-red-50 dark:bg-red-900/20">
                  <div className="text-2xl font-bold text-red-600">0-6</div>
                  <div className="text-xs text-muted-foreground mt-1">Detractors</div>
                </div>
                <div className="text-center p-3 rounded-lg bg-orange-50 dark:bg-orange-900/20">
                  <div className="text-2xl font-bold text-orange-600">7-8</div>
                  <div className="text-xs text-muted-foreground mt-1">Passives</div>
                </div>
                <div className="text-center p-3 rounded-lg bg-green-50 dark:bg-green-900/20">
                  <div className="text-2xl font-bold text-green-600">9-10</div>
                  <div className="text-xs text-muted-foreground mt-1">Promoters</div>
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <Button variant="ghost" onClick={handleSkip}>
                Skip for now
              </Button>
            </div>
          </>
        )}

        {step === 'reason' && score !== null && (
          <>
            <DialogHeader>
              <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${getScoreCategoryInfo()?.color} flex items-center justify-center mx-auto mb-2`}>
                {getScoreCategoryInfo()?.icon}
              </div>
              <DialogTitle className="text-2xl text-center">
                {getScoreCategoryInfo()?.title}
              </DialogTitle>
              <DialogDescription className="text-base text-center">
                {getScoreCategoryInfo()?.message}
              </DialogDescription>
            </DialogHeader>

            <div className="py-4">
              <div className="mb-4">
                <label className="text-sm font-medium mb-2 block">
                  What's the main reason for your score?
                </label>
                <Textarea
                  placeholder={
                    score >= 9
                      ? 'What did you love most about your ride?'
                      : score >= 7
                      ? 'What could we improve?'
                      : 'What went wrong? We want to make this right.'
                  }
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  rows={4}
                  className="resize-none"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Optional, but helps us improve
                </p>
              </div>

              {/* Quick reason buttons */}
              {score >= 9 && (
                <div className="space-y-2">
                  <p className="text-xs font-medium text-muted-foreground">Quick select:</p>
                  <div className="flex flex-wrap gap-2">
                    {['Great driver', 'Clean car', 'Fast pickup', 'Smooth ride', 'Good price'].map((tag) => (
                      <Button
                        key={tag}
                        variant="outline"
                        size="sm"
                        onClick={() => setReason(reason ? `${reason}, ${tag}` : tag)}
                      >
                        {tag}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              {score >= 7 && score < 9 && (
                <div className="space-y-2">
                  <p className="text-xs font-medium text-muted-foreground">Quick select:</p>
                  <div className="flex flex-wrap gap-2">
                    {['Long wait time', 'Price too high', 'App difficult to use', 'Route not optimal'].map((tag) => (
                      <Button
                        key={tag}
                        variant="outline"
                        size="sm"
                        onClick={() => setReason(reason ? `${reason}, ${tag}` : tag)}
                      >
                        {tag}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              {score < 7 && (
                <div className="space-y-2">
                  <p className="text-xs font-medium text-muted-foreground">Quick select:</p>
                  <div className="flex flex-wrap gap-2">
                    {['Unsafe driving', 'Rude driver', 'Dirty car', 'Wrong route', 'Overcharged'].map((tag) => (
                      <Button
                        key={tag}
                        variant="outline"
                        size="sm"
                        onClick={() => setReason(reason ? `${reason}, ${tag}` : tag)}
                      >
                        {tag}
                      </Button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setStep('score')} className="flex-1">
                Back
              </Button>
              <Button 
                onClick={handleSubmit} 
                disabled={submitting}
                className="flex-1"
              >
                {submitting ? 'Submitting...' : 'Submit Feedback'}
              </Button>
            </div>
          </>
        )}

        {step === 'complete' && (
          <>
            <DialogHeader>
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-teal-500 to-blue-500 flex items-center justify-center mx-auto mb-2">
                <Star className="w-8 h-8 text-white fill-white" />
              </div>
              <DialogTitle className="text-2xl text-center">
                Thank you! 🎉
              </DialogTitle>
              <DialogDescription className="text-base text-center">
                Your feedback helps us improve Wassel for everyone.
              </DialogDescription>
            </DialogHeader>

            <div className="py-4 text-center">
              <p className="text-sm text-muted-foreground">
                This window will close automatically...
              </p>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

/**
 * Hook to trigger NPS survey after trip completion
 */
export function useNPSSurvey() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentTripId, setCurrentTripId] = useState<string | null>(null);

  const triggerSurvey = (tripId: string) => {
    setCurrentTripId(tripId);
    setIsOpen(true);
  };

  const closeSurvey = () => {
    setIsOpen(false);
    setCurrentTripId(null);
  };

  return {
    isOpen,
    currentTripId,
    triggerSurvey,
    closeSurvey,
    NPSSurveyComponent: currentTripId ? (
      <NPSSurvey
        tripId={currentTripId}
        isOpen={isOpen}
        onClose={closeSurvey}
      />
    ) : null,
  };
}
