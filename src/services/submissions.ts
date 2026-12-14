export type SubmissionType =
  | 'filter_questionnaire'
  | 'service_enquiry'
  | 'brand_enquiry'
  | 'commercial_enquiry'
  | 'contact_enquiry'
  | 'future_launch_subscription';

export interface SubmissionResult {
  success: boolean;
  mode: 'production_supabase' | 'demo_local_storage';
  referenceId: string;
  submittedAt: string;
  message: string;
}

const DEMO_STORAGE_KEY = 'crown_filters_demo_submissions_v1';

interface SupabaseEnvConfig {
  url?: string;
  anonKey?: string;
}

function getBackendConfig(): SupabaseEnvConfig {
  return {
    url: import.meta.env.VITE_SUPABASE_URL as string | undefined,
    anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined,
  };
}

function generateReferenceId(type: SubmissionType): string {
  const prefixMap: Record<SubmissionType, string> = {
    filter_questionnaire: 'CF-WF',
    service_enquiry: 'CF-SV',
    brand_enquiry: 'CF-BR',
    commercial_enquiry: 'CF-CM',
    contact_enquiry: 'CF-CT',
    future_launch_subscription: 'CF-FL',
  };
  const randomCode = Math.floor(100000 + Math.random() * 900000);
  return `${prefixMap[type]}-${randomCode}`;
}

const TABLE_MAP: Record<SubmissionType, string> = {
  filter_questionnaire: 'filter_questionnaires',
  service_enquiry: 'customer_enquiries',
  brand_enquiry: 'customer_enquiries',
  commercial_enquiry: 'commercial_enquiries',
  contact_enquiry: 'customer_enquiries',
  future_launch_subscription: 'future_launch_subscribers',
};

/**
 * Backend-ready submission gateway.
 * Uses Supabase REST API when VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are configured.
 * Otherwise falls back cleanly to an isolated demo storage bucket without mixing demo and production data.
 */
export async function submitCrownForm(
  type: SubmissionType,
  payload: Record<string, unknown>
): Promise<SubmissionResult> {
  const submittedAt = new Date().toISOString();
  const referenceId = generateReferenceId(type);
  const { url, anonKey } = getBackendConfig();

  const record = {
    reference_id: referenceId,
    submission_type: type,
    submitted_at: submittedAt,
    payload,
  };

  if (url && anonKey) {
    const tableName = TABLE_MAP[type];
    const endpoint = `${url.replace(/\/$/, '')}/rest/v1/${tableName}`;
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: anonKey,
        Authorization: `Bearer ${anonKey}`,
        Prefer: 'return=minimal',
      },
      body: JSON.stringify(record),
    });

    if (!response.ok) {
      throw new Error(`Submission endpoint returned status ${response.status}`);
    }

    return {
      success: true,
      mode: 'production_supabase',
      referenceId,
      submittedAt,
      message: 'Your requirements have been recorded.',
    };
  }

  // Isolated demo storage mode when backend credentials are not supplied
  try {
    const existingRaw = window.localStorage.getItem(DEMO_STORAGE_KEY);
    const existing: unknown[] = existingRaw ? JSON.parse(existingRaw) : [];
    const next = [
      ...existing.slice(-49),
      {
        ...record,
        storage_environment: 'demo_browser_local',
      },
    ];
    window.localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Non-blocking fallback if localStorage is restricted
  }

  return {
    success: true,
    mode: 'demo_local_storage',
    referenceId,
    submittedAt,
    message:
      'Recorded in interactive demo mode (browser storage). Ready for live Supabase backend connection.',
  };
}

