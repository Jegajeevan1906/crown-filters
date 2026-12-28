import { useEffect, useState, type FormEvent } from 'react';
import { useLocation } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Droplets,
  Info,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import { buildWhatsAppLink } from '../config/business';
import { trackConversionEvent } from '../services/analytics';
import { submitCrownForm, type SubmissionResult } from '../services/submissions';
import {
  buildPreliminaryGuidance,
  isCommercialUsage,
  type FilterQuestionnaireState,
  type HouseholdSizeOption,
  type RequirementOption,
  type UsagePlaceOption,
  type WaterProblemOption,
  type WaterSourceOption,
} from '../utils/filterRecommendation';

const INITIAL_STATE: FilterQuestionnaireState = {
  waterSource: '',
  waterProblems: [],
  usagePlace: '',
  requirement: '',
  householdSize: '',
  commercialDailyLitres: '',
  commercialNeedsAssessment: false,
  contactName: '',
  mobile: '',
  email: '',
  pinCode: '',
  location: '',
  additionalRequirements: '',
};

const WATER_SOURCES: { id: WaterSourceOption; label: string; hint: string }[] = [
  { id: 'borewell', label: 'Borewell Water', hint: 'Groundwater pump supply' },
  { id: 'tanker', label: 'Tanker Water', hint: 'Delivered water stored in sump' },
  { id: 'municipal', label: 'Municipal Corporation Water', hint: 'Cauvery / piped supply' },
  { id: 'mixed', label: 'Mixed Water Supply', hint: 'Blended or seasonal switching' },
  { id: 'unsure', label: 'Other / Not Sure', hint: 'Need help verifying source' },
];

const WATER_PROBLEMS: { id: WaterProblemOption; label: string }[] = [
  { id: 'scaling', label: 'White deposits or scaling' },
  { id: 'taste', label: 'Unusual taste' },
  { id: 'smell', label: 'Unusual smell' },
  { id: 'sediments', label: 'Visible particles or sediments' },
  { id: 'high_tds', label: 'High TDS reading' },
  { id: 'hardness', label: 'Water hardness' },
  { id: 'none', label: 'No noticeable problem' },
  { id: 'unsure', label: 'Not sure' },
];

const USAGE_PLACES: { id: UsagePlaceOption; label: string }[] = [
  { id: 'individual_home', label: 'Individual Home' },
  { id: 'apartment', label: 'Apartment' },
  { id: 'office', label: 'Office' },
  { id: 'restaurant_hotel', label: 'Restaurant / Hotel' },
  { id: 'hospital', label: 'Hospital' },
  { id: 'school_college', label: 'School / College' },
  { id: 'industrial', label: 'Industrial Facility' },
  { id: 'other', label: 'Other' },
];

const REQUIREMENTS: { id: RequirementOption; label: string }[] = [
  { id: 'new_purifier', label: 'Complete new water purifier' },
  { id: 'servicing', label: 'Existing purifier servicing' },
  { id: 'filter_membrane', label: 'Filter or membrane replacement' },
  { id: 'commercial_ro', label: 'Commercial RO plant' },
  { id: 'water_softener', label: 'Water softener' },
  { id: 'relocation', label: 'Relocation' },
  { id: 'consultation', label: 'Expert consultation' },
];

const HOUSEHOLD_SIZES: { id: HouseholdSizeOption; label: string }[] = [
  { id: '1_2', label: '1–2 People' },
  { id: '3_4', label: '3–4 People' },
  { id: '5_6', label: '5–6 People' },
  { id: '6_plus', label: 'More than 6 People' },
];

const STEP_LABELS = [
  'Water Source',
  'Water Observations',
  'Usage Context',
  'Requirement',
  'Capacity',
  'Your Details',
];

interface FilterFinderWizardProps {
  compactHeading?: boolean;
  stepAnchorId?: string;
  resetOnHashTarget?: boolean;
}

export function FilterFinderWizard({
  compactHeading = false,
  stepAnchorId,
  resetOnHashTarget = false,
}: FilterFinderWizardProps) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FilterQuestionnaireState>(INITIAL_STATE);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmissionResult | null>(null);
  const location = useLocation();

  useEffect(() => {
    if (!resetOnHashTarget || !stepAnchorId) return;
    if (location.hash === `#${stepAnchorId}`) {
      setStep(1);
      setReceipt(null);
      setError('');
    }
  }, [resetOnHashTarget, stepAnchorId, location.pathname, location.hash, location.key]);

  const commercial = isCommercialUsage(form.usagePlace) || form.requirement === 'commercial_ro';
  const guidance = buildPreliminaryGuidance(form);

  const toggleProblem = (id: WaterProblemOption) => {
    setForm((prev) => {
      if (id === 'none' || id === 'unsure') {
        const alreadySelected = prev.waterProblems.includes(id);
        return { ...prev, waterProblems: alreadySelected ? [] : [id] };
      }
      const filtered = prev.waterProblems.filter((p) => p !== 'none' && p !== 'unsure');
      const exists = filtered.includes(id);
      return {
        ...prev,
        waterProblems: exists ? filtered.filter((p) => p !== id) : [...filtered, id],
      };
    });
    setError('');
  };

  const canProceed = (): boolean => {
    if (step === 1) return form.waterSource !== '';
    if (step === 2) return form.waterProblems.length > 0;
    if (step === 3) return form.usagePlace !== '';
    if (step === 4) return form.requirement !== '';
    if (step === 5) {
      if (commercial) {
        return form.commercialNeedsAssessment || form.commercialDailyLitres.trim() !== '';
      }
      return form.householdSize !== '';
    }
    return true;
  };

  const handleNext = () => {
    if (!canProceed()) {
      setError('Please select an option to continue.');
      return;
    }
    setError('');
    setStep((s) => Math.min(6, s + 1));
  };

  const handleBack = () => {
    setError('');
    setStep((s) => Math.max(1, s - 1));
  };

  const handleReset = () => {
    setForm(INITIAL_STATE);
    setStep(1);
    setError('');
    setReceipt(null);
  };

  const buildFullWhatsAppMessage = () => {
    const sourceLabel =
      WATER_SOURCES.find((s) => s.id === form.waterSource)?.label || 'Not specified';
    const observationsLabel =
      form.waterProblems
        .map((p) => WATER_PROBLEMS.find((x) => x.id === p)?.label)
        .filter(Boolean)
        .join(', ') || 'Not specified';
    const usageLabel =
      USAGE_PLACES.find((u) => u.id === form.usagePlace)?.label || 'Not specified';
    const requirementLabel =
      REQUIREMENTS.find((r) => r.id === form.requirement)?.label || 'Not specified';
    const capacityLabel = commercial
      ? form.commercialNeedsAssessment
        ? 'Needs expert capacity assessment'
        : `${form.commercialDailyLitres || 'Not specified'} litres/day`
      : HOUSEHOLD_SIZES.find((h) => h.id === form.householdSize)?.label || 'Not specified';
    const prelimTechs = guidance.suggestedTechnologies.map((t) => t.name).join(', ');

    const lines = [
      'Hello Crown Filters, I submitted my Find Your Filter details:',
      form.contactName.trim() ? `Name: ${form.contactName.trim()}` : '',
      form.mobile.trim() ? `Mobile: ${form.mobile.trim()}` : '',
      form.email.trim() ? `Email: ${form.email.trim()}` : '',
      `Location / PIN: ${form.location.trim() || 'Bengaluru'}${form.pinCode.trim() ? ` - ${form.pinCode.trim()}` : ''}`,
      `Water Source: ${sourceLabel}`,
      `Observations: ${observationsLabel}`,
      `Usage: ${usageLabel}`,
      `Requirement: ${requirementLabel}`,
      `Capacity / Size: ${capacityLabel}`,
      `Preliminary Technologies: ${prelimTechs}`,
      form.additionalRequirements.trim()
        ? `Additional Notes: ${form.additionalRequirements.trim()}`
        : '',
    ].filter(Boolean);

    return lines.join('\n');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleanedMobile = form.mobile.replace(/\D/g, '');
    if (form.contactName.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (cleanedMobile.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!form.pinCode.trim() || !form.location.trim()) {
      setError('Please share your PIN code and Bengaluru locality.');
      return;
    }

    setError('');
    setSubmitting(true);

    // Build and open WhatsApp synchronously inside the user submit gesture so browsers don't block it
    const whatsAppUrl = buildWhatsAppLink(buildFullWhatsAppMessage());
    window.open(whatsAppUrl, '_blank', 'noopener,noreferrer');
    trackConversionEvent('whatsapp_click', { label: 'wizard_submit_redirect' });

    try {
      const result = await submitCrownForm('filter_questionnaire', {
        answers: form,
        preliminaryTechnologies: guidance.suggestedTechnologies.map((t) => t.name),
      });

      trackConversionEvent('filter_questionnaire_complete', {
        source: form.waterSource,
        category: form.usagePlace,
        service: form.requirement,
      });

      setReceipt(result);
    } catch {
      setError('Could not save your questionnaire right now. Please try WhatsApp below.');
    } finally {
      setSubmitting(false);
    }
  };

  const summaryWhatsAppText = buildFullWhatsAppMessage();

  return (
    <div className="crown-surface rounded-xl border border-[#C6DAEA] shadow-[0_14px_40px_-16px_rgba(7,59,92,0.14)]">
      {/* Top progress header */}
      <div className="border-b border-[#C6DAEA] bg-[#D5E5F2]/80 px-4 py-3.5 sm:px-8 sm:py-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#1261A0]">
            <Droplets className="h-3.5 w-3.5 text-[#36BFD0]" />
            Interactive Water Assessment
          </span>
          {!receipt && (
            <div className="shrink-0 text-xs font-semibold text-[#073B5C]">
              Step {step} of 6 &mdash; {STEP_LABELS[step - 1]}
            </div>
          )}
        </div>
        {!compactHeading && (
          <p className="mt-1 font-serif text-sm font-medium text-[#172B3A]">
            Before we recommend a filter, we would like to understand your water.
          </p>
        )}

        {/* 6-step bar */}
        <div className="mt-3 grid grid-cols-6 gap-1.5" aria-label="Questionnaire progress">
          {STEP_LABELS.map((label, idx) => {
            const stepNum = idx + 1;
            const active = stepNum === step && !receipt;
            const completed = stepNum < step || Boolean(receipt);
            return (
              <div key={label} className="space-y-1">
                <div
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    completed
                      ? 'bg-[#36BFD0]'
                      : active
                        ? 'bg-[#073B5C]'
                        : 'bg-[#DCE7ED]'
                  }`}
                />
                <span className="hidden text-[11px] font-medium text-[#64748B] md:block">
                  {label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main content area */}
      <div className="p-5 sm:p-8">
        {receipt ? (
          <div className="space-y-6">
            <div className="rounded-xl border border-[#80DDE5] bg-[#DCEAF5]/85 p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-[#073B5C] px-2.5 py-1 text-xs font-semibold text-white">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#80DDE5]" />
                    Submission Recorded &bull; {receipt.referenceId}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl font-bold text-[#073B5C]">
                    {guidance.headline}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#172B3A]">
                    {guidance.reassuranceNote}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#C6DAEA] bg-[#EEF5FB] px-3 py-2 text-xs font-semibold text-[#073B5C] hover:bg-[#E2EEF7]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Start Again
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {guidance.suggestedTechnologies.map((tech) => (
                <div
                  key={tech.name}
                  className="rounded-lg border border-[#C6DAEA] bg-[#EEF5FB] p-4"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#1261A0]">
                    Preliminary Category
                  </p>
                  <h4 className="mt-1 font-serif text-base font-bold text-[#073B5C]">
                    {tech.name}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
                    {tech.rationale}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-lg border border-[#DCE7ED] bg-[#F3F8FA] p-4 text-xs leading-relaxed text-[#64748B]">
              <p className="font-semibold text-[#073B5C]">Important Technical Note</p>
              <p className="mt-1">{guidance.caveat}</p>
              <p className="mt-2 text-[11px]">
                Storage mode:{' '}
                <span className="font-medium text-[#172B3A]">
                  {receipt.mode === 'production_supabase'
                    ? 'Production Supabase Queue'
                    : 'Functional Demo Storage (Separated from Production)'}
                </span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={buildWhatsAppLink(summaryWhatsAppText)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackConversionEvent('whatsapp_click', { label: 'wizard_receipt_whatsapp' })
                }
                className="inline-flex items-center gap-2 rounded-lg bg-[#073B5C] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1261A0]"
              >
                <MessageCircle className="h-4 w-4 text-[#80DDE5]" />
                Send / Reopen Message on WhatsApp
              </a>
            </div>
          </div>
        ) : (
          <div id={stepAnchorId} className="scroll-mt-[84px] transition-all duration-200">
            {/* STEP 1 */}
            {step === 1 && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1261A0]">
                  Step 1 &mdash; Water Source
                </p>
                <h3 className="mt-1 font-serif text-xl font-bold text-[#073B5C]">
                  Where does your water come from?
                </h3>
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {WATER_SOURCES.map((opt) => {
                    const selected = form.waterSource === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setForm((prev) => ({ ...prev, waterSource: opt.id }));
                          setError('');
                        }}
                        className={`flex min-h-[52px] w-full flex-col items-start justify-center rounded-lg border p-3.5 text-left transition sm:p-4 ${
                          selected
                            ? 'border-[#1261A0] bg-[#D9E9F6] ring-2 ring-[#36BFD0]/35'
                            : 'border-[#C6DAEA] bg-[#EFF6FC] hover:border-[#80DDE5]'
                        }`}
                      >
                        <span className="font-serif text-sm font-bold leading-snug text-[#073B5C]">
                          {opt.label}
                        </span>
                        <span className="mt-1 text-xs leading-relaxed text-[#64748B]">{opt.hint}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1261A0]">
                  Step 2 &mdash; Water Problem (Select all that apply)
                </p>
                <h3 className="mt-1 font-serif text-xl font-bold text-[#073B5C]">
                  What have you noticed about your water?
                </h3>
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {WATER_PROBLEMS.map((opt) => {
                    const checked = form.waterProblems.includes(opt.id);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => toggleProblem(opt.id)}
                        className={`flex min-h-[48px] w-full items-center justify-between gap-3 rounded-lg border px-4 py-3.5 text-left text-sm font-medium transition ${
                          checked
                            ? 'border-[#1261A0] bg-[#D9E9F6] font-semibold text-[#073B5C]'
                            : 'border-[#C6DAEA] bg-[#EFF6FC] text-[#172B3A] hover:border-[#80DDE5]'
                        }`}
                      >
                        <span className="leading-snug">{opt.label}</span>
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                            checked
                              ? 'border-[#073B5C] bg-[#073B5C] text-white'
                              : 'border-[#DCE7ED]'
                          }`}
                        >
                          {checked && <Check className="h-3.5 w-3.5" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 3 */}
            {step === 3 && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1261A0]">
                  Step 3 &mdash; Usage
                </p>
                <h3 className="mt-1 font-serif text-xl font-bold text-[#073B5C]">
                  Where do you need water purification?
                </h3>
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {USAGE_PLACES.map((opt) => {
                    const selected = form.usagePlace === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setForm((prev) => ({ ...prev, usagePlace: opt.id }));
                          setError('');
                        }}
                        className={`min-h-[48px] w-full rounded-lg border px-4 py-3.5 text-left text-sm font-semibold leading-snug transition ${
                          selected
                            ? 'border-[#1261A0] bg-[#D9E9F6] text-[#073B5C] ring-2 ring-[#36BFD0]/35'
                            : 'border-[#C6DAEA] bg-[#EFF6FC] text-[#172B3A] hover:border-[#80DDE5]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 4 */}
            {step === 4 && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1261A0]">
                  Step 4 &mdash; Requirement
                </p>
                <h3 className="mt-1 font-serif text-xl font-bold text-[#073B5C]">
                  What are you looking for?
                </h3>
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {REQUIREMENTS.map((opt) => {
                    const selected = form.requirement === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setForm((prev) => ({ ...prev, requirement: opt.id }));
                          setError('');
                        }}
                        className={`min-h-[48px] w-full rounded-lg border px-4 py-3.5 text-left text-sm font-semibold leading-snug transition ${
                          selected
                            ? 'border-[#1261A0] bg-[#D9E9F6] text-[#073B5C] ring-2 ring-[#36BFD0]/35'
                            : 'border-[#C6DAEA] bg-[#EFF6FC] text-[#172B3A] hover:border-[#80DDE5]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 5 */}
            {step === 5 && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1261A0]">
                  Step 5 &mdash; {commercial ? 'Commercial Capacity' : 'Household Size'}
                </p>
                <h3 className="mt-1 font-serif text-xl font-bold text-[#073B5C]">
                  {commercial
                    ? 'What is your approximate daily water consumption?'
                    : 'How many people use drinking water daily?'}
                </h3>

                {commercial ? (
                  <div className="mt-5 space-y-4">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-[#172B3A]">
                        Estimated Required Litres Per Day
                      </label>
                      <input
                        type="number"
                        min="1"
                        value={form.commercialDailyLitres}
                        onChange={(e) => {
                          setForm((prev) => ({
                            ...prev,
                            commercialDailyLitres: e.target.value,
                            commercialNeedsAssessment: false,
                          }));
                          setError('');
                        }}
                        placeholder="e.g. 500"
                        className="w-full max-w-xs rounded-lg border border-[#DCE7ED] px-3.5 py-2.5 text-sm text-[#172B3A] outline-none focus:border-[#1261A0] focus:ring-2 focus:ring-[#36BFD0]/25"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setForm((prev) => ({
                          ...prev,
                          commercialNeedsAssessment: !prev.commercialNeedsAssessment,
                        }));
                        setError('');
                      }}
                      className={`flex min-h-[48px] w-full items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm font-semibold leading-snug transition ${
                        form.commercialNeedsAssessment
                          ? 'border-[#1261A0] bg-[#D9E9F6] text-[#073B5C]'
                          : 'border-[#C6DAEA] bg-[#EFF6FC] text-[#172B3A]'
                      }`}
                    >
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                          form.commercialNeedsAssessment
                            ? 'border-[#073B5C] bg-[#073B5C] text-white'
                            : 'border-[#DCE7ED]'
                        }`}
                      >
                        {form.commercialNeedsAssessment && <Check className="h-3.5 w-3.5" />}
                      </span>
                      <span>Not sure &mdash; include an expert capacity assessment</span>
                    </button>
                  </div>
                ) : (
                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {HOUSEHOLD_SIZES.map((opt) => {
                      const selected = form.householdSize === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setForm((prev) => ({ ...prev, householdSize: opt.id }));
                            setError('');
                          }}
                          className={`min-h-[48px] w-full rounded-lg border px-4 py-3.5 text-left text-sm font-semibold leading-snug transition ${
                            selected
                              ? 'border-[#1261A0] bg-[#D9E9F6] text-[#073B5C] ring-2 ring-[#36BFD0]/35'
                              : 'border-[#C6DAEA] bg-[#EFF6FC] text-[#172B3A] hover:border-[#80DDE5]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* STEP 6 — PRELIMINARY TECHNOLOGIES PREVIEW + CUSTOMER CONTACT */}
            {step === 6 && (
              <div className="space-y-6">
                <div className="rounded-xl border border-[#C6DAEA] bg-[#DCEAF5]/85 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1261A0]">
                    Preliminary Orientation
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-bold text-[#073B5C]">
                    {guidance.headline}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#172B3A]">
                    {guidance.reassuranceNote}
                  </p>

                  <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                    {guidance.suggestedTechnologies.map((tech) => (
                      <div
                        key={tech.name}
                        className="rounded-lg border border-[#C6DAEA] bg-[#EFF6FC] p-3.5"
                      >
                        <p className="font-serif text-sm font-bold text-[#073B5C]">
                          {tech.name}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                          {tech.rationale}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-[#C6DAEA] bg-[#EFF6FC] p-3.5 text-xs leading-relaxed text-[#64748B]">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1261A0]" />
                    <div>
                      <span className="font-semibold text-[#073B5C]">
                        Why testing comes before final choice:{' '}
                      </span>
                      {guidance.caveat}
                    </div>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <h4 className="font-serif text-base font-bold text-[#073B5C]">
                    Step 6 &mdash; Share Your Details to Receive Tailored Guidance
                  </h4>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#172B3A]">
                        Customer Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.contactName}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, contactName: e.target.value }))
                        }
                        placeholder="Full name"
                        className="crown-input w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none focus:border-[#1261A0] focus:ring-2 focus:ring-[#36BFD0]/25"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#172B3A]">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.mobile}
                        onChange={(e) => setForm((prev) => ({ ...prev, mobile: e.target.value }))}
                        placeholder="10-digit mobile number"
                        className="crown-input w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none focus:border-[#1261A0] focus:ring-2 focus:ring-[#36BFD0]/25"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#172B3A]">
                        Email (Optional)
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                        placeholder="name@example.com"
                        className="crown-input w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none focus:border-[#1261A0] focus:ring-2 focus:ring-[#36BFD0]/25"
                      />
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs font-semibold text-[#172B3A]">
                          PIN Code *
                        </label>
                        <input
                          type="text"
                          required
                          maxLength={6}
                          value={form.pinCode}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, pinCode: e.target.value }))
                          }
                          placeholder="560043"
                          className="crown-input w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none focus:border-[#1261A0] focus:ring-2 focus:ring-[#36BFD0]/25"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-semibold text-[#172B3A]">
                          Location *
                        </label>
                        <input
                          type="text"
                          required
                          value={form.location}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, location: e.target.value }))
                          }
                          placeholder="e.g. Banaswadi"
                          className="crown-input w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none focus:border-[#1261A0] focus:ring-2 focus:ring-[#36BFD0]/25"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#172B3A]">
                      Additional Requirements
                    </label>
                    <textarea
                      rows={2}
                      value={form.additionalRequirements}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          additionalRequirements: e.target.value,
                        }))
                      }
                      placeholder="Any brand preference, kitchen space notes, or existing TDS reading..."
                      className="crown-input w-full rounded-lg border px-3.5 py-2 text-sm outline-none focus:border-[#1261A0] focus:ring-2 focus:ring-[#36BFD0]/25"
                    />
                  </div>

                  {error && (
                    <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="button"
                      onClick={handleBack}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg border border-[#DCE7ED] px-4 py-2.5 text-sm font-semibold text-[#172B3A] hover:bg-[#F3F8FA] sm:w-auto"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Back
                    </button>

                    <div className="flex flex-col gap-3 sm:flex-row">
                      <a
                        href={buildWhatsAppLink(summaryWhatsAppText)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackConversionEvent('whatsapp_click', {
                            label: 'wizard_step6_whatsapp',
                          })
                        }
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#1261A0] px-4 py-2.5 text-sm font-semibold text-[#073B5C] transition hover:bg-[#F3F8FA] sm:w-auto"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0 text-[#1261A0]" />
                        <span>Talk to Our Expert on WhatsApp</span>
                      </a>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#073B5C] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1261A0] disabled:opacity-60 sm:w-auto"
                      >
                        {submitting ? 'Submitting...' : 'Submit My Requirements'}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            )}

            {/* Navigation controls for steps 1–5 */}
            {step < 6 && (
              <div className="mt-7 flex flex-col gap-3 border-t border-[#DCE7ED] pt-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  {step > 1 && (
                    <button
                      type="button"
                      onClick={handleBack}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg border border-[#DCE7ED] px-4 py-2.5 text-sm font-semibold text-[#172B3A] hover:bg-[#F3F8FA] sm:w-auto"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Back
                    </button>
                  )}
                </div>

                <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-3">
                  {error && <span className="text-xs font-medium text-red-600">{error}</span>}
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#073B5C] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1261A0] sm:w-auto"
                  >
                    Continue
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

