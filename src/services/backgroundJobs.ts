/**
 * Background Jobs Service
 * Handles async tasks: ride matching, notifications, cleanup, reports
 */

import { createClient } from '@supabase/supabase-js';

// Conditional Supabase initialization
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

let supabase: ReturnType<typeof createClient> | null = null;

if (supabaseUrl && supabaseKey) {
  supabase = createClient(supabaseUrl, supabaseKey);
}

// Job types
export type JobType = 
  | 'ride_matching'
  | 'send_notification'
  | 'process_payment'
  | 'generate_report'
  | 'cleanup_old_data'
  | 'update_driver_stats'
  | 'send_email'
  | 'send_sms'
  | 'calculate_surge_pricing';

export interface Job {
  id: string;
  type: JobType;
  data: Record<string, any>;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  attempts: number;
  maxAttempts: number;
  error?: string;
  scheduledFor?: string;
  createdAt: string;
  updatedAt: string;
}

class BackgroundJobService {
  private workers: Map<JobType, (data: any) => Promise<void>> = new Map();
  private isProcessing = false;
  private processingInterval: number | null = null;

  constructor() {
    this.registerWorkers();
  }

  /**
   * Register job workers
   */
  private registerWorkers() {
    // Ride matching worker
    this.workers.set('ride_matching', async (data) => {
      console.log('Matching rides:', data);
      // TODO: Implement ride matching algorithm
      await this.matchRides(data.criteria);
    });

    // Notification worker
    this.workers.set('send_notification', async (data) => {
      console.log('Sending notification:', data);
      await this.sendNotification(data);
    });

    // Payment processing worker
    this.workers.set('process_payment', async (data) => {
      console.log('Processing payment:', data);
      await this.processPayment(data);
    });

    // Report generation worker
    this.workers.set('generate_report', async (data) => {
      console.log('Generating report:', data);
      await this.generateReport(data);
    });

    // Data cleanup worker
    this.workers.set('cleanup_old_data', async (data) => {
      console.log('Cleaning up old data:', data);
      await this.cleanupOldData(data);
    });

    // Driver stats update worker
    this.workers.set('update_driver_stats', async (data) => {
      console.log('Updating driver stats:', data);
      await this.updateDriverStats(data);
    });

    // Email worker
    this.workers.set('send_email', async (data) => {
      console.log('Sending email:', data);
      await this.sendEmail(data);
    });

    // SMS worker
    this.workers.set('send_sms', async (data) => {
      console.log('Sending SMS:', data);
      await this.sendSMS(data);
    });

    // Surge pricing worker
    this.workers.set('calculate_surge_pricing', async (data) => {
      console.log('Calculating surge pricing:', data);
      await this.calculateSurgePricing(data);
    });
  }

  /**
   * Add job to queue
   */
  async addJob(
    type: JobType,
    data: Record<string, any>,
    options?: {
      scheduledFor?: Date;
      maxAttempts?: number;
    }
  ): Promise<string> {
    if (!supabase) {
      console.warn('Supabase not initialized. Job not added.');
      return 'mock-job-id';
    }

    try {
      const job = {
        type,
        data,
        status: 'pending',
        attempts: 0,
        max_attempts: options?.maxAttempts || 3,
        scheduled_for: options?.scheduledFor?.toISOString(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      const { data: insertedJob, error } = await supabase
        .from('background_jobs')
        .insert(job)
        .select()
        .single();

      if (error) throw error;

      console.log('Job added to queue:', insertedJob.id);
      return insertedJob.id;
    } catch (error) {
      console.error('Failed to add job:', error);
      throw error;
    }
  }

  /**
   * Start processing jobs
   */
  startProcessing(intervalMs: number = 5000) {
    if (!supabase) {
      console.warn('Supabase not initialized. Background jobs disabled.');
      return;
    }

    if (this.isProcessing) {
      console.log('Job processor already running');
      return;
    }

    this.isProcessing = true;
    console.log('Starting job processor...');

    this.processingInterval = setInterval(async () => {
      await this.processNextJob();
    }, intervalMs) as unknown as number;
  }

  /**
   * Stop processing jobs
   */
  stopProcessing() {
    if (this.processingInterval) {
      clearInterval(this.processingInterval);
      this.processingInterval = null;
    }
    this.isProcessing = false;
    console.log('Job processor stopped');
  }

  /**
   * Process next pending job
   */
  private async processNextJob() {
    if (!supabase) return;

    try {
      // Get next pending job
      const { data: jobs, error } = await supabase
        .from('background_jobs')
        .select('*')
        .eq('status', 'pending')
        .lte('scheduled_for', new Date().toISOString())
        .order('created_at', { ascending: true })
        .limit(1);

      if (error) throw error;
      if (!jobs || jobs.length === 0) return;

      const job = jobs[0];

      // Update status to processing
      await supabase
        .from('background_jobs')
        .update({ status: 'processing', updated_at: new Date().toISOString() })
        .eq('id', job.id);

      // Get worker for job type
      const worker = this.workers.get(job.type as JobType);
      if (!worker) {
        throw new Error(`No worker registered for job type: ${job.type}`);
      }

      // Execute job
      try {
        await worker(job.data);

        // Mark as completed
        await supabase
          .from('background_jobs')
          .update({
            status: 'completed',
            updated_at: new Date().toISOString(),
          })
          .eq('id', job.id);

        console.log('Job completed:', job.id);
      } catch (error) {
        // Handle job failure
        await this.handleJobFailure(job, error);
      }
    } catch (error) {
      console.error('Error processing job:', error);
    }
  }

  /**
   * Handle job failure with retry logic
   */
  private async handleJobFailure(job: any, error: any) {
    const newAttempts = job.attempts + 1;

    if (newAttempts >= job.max_attempts) {
      // Mark as failed permanently
      await supabase
        .from('background_jobs')
        .update({
          status: 'failed',
          attempts: newAttempts,
          error: error.message,
          updated_at: new Date().toISOString(),
        })
        .eq('id', job.id);

      console.error('Job failed permanently:', job.id, error);
    } else {
      // Retry with exponential backoff
      const backoffMs = Math.pow(2, newAttempts) * 1000;
      const scheduledFor = new Date(Date.now() + backoffMs).toISOString();

      await supabase
        .from('background_jobs')
        .update({
          status: 'pending',
          attempts: newAttempts,
          error: error.message,
          scheduled_for: scheduledFor,
          updated_at: new Date().toISOString(),
        })
        .eq('id', job.id);

      console.log(`Job retry scheduled (attempt ${newAttempts}):`, job.id);
    }
  }

  // ==================== JOB IMPLEMENTATIONS ====================

  private async matchRides(criteria: any) {
    // TODO: Implement ride matching algorithm
    console.log('Matching rides with criteria:', criteria);
  }

  private async sendNotification(data: any) {
    // TODO: Integrate with push notification service
    console.log('Sending notification:', data);
  }

  private async processPayment(data: any) {
    // TODO: Process payment via Stripe
    console.log('Processing payment:', data);
  }

  private async generateReport(data: any) {
    // TODO: Generate PDF/Excel report
    console.log('Generating report:', data);
  }

  private async cleanupOldData(data: any) {
    // TODO: Delete old records
    const daysOld = data.daysOld || 90;
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - daysOld);

    console.log('Cleaning up data older than:', cutoffDate);
  }

  private async updateDriverStats(data: any) {
    // TODO: Recalculate driver statistics
    console.log('Updating driver stats:', data);
  }

  private async sendEmail(data: any) {
    // TODO: Send email via SendGrid
    console.log('Sending email:', data);
  }

  private async sendSMS(data: any) {
    // TODO: Send SMS via Twilio
    console.log('Sending SMS:', data);
  }

  private async calculateSurgePricing(data: any) {
    // TODO: Calculate surge pricing based on supply/demand
    console.log('Calculating surge pricing:', data);
  }
}

export const backgroundJobService = new BackgroundJobService();

// Auto-start in production only if Supabase is configured
if (import.meta.env.PROD && supabase) {
  backgroundJobService.startProcessing();
}