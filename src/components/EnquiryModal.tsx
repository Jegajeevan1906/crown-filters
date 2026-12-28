import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppLink } from '../config/business';
import { trackConversionEvent } from '../services/analytics';
import { submitCrownForm, type SubmissionResult } from '../services/submissions';

export interface EnquiryContext {
  subject: string;
  sourceType: 'consultation' | 'service' | 'brand';
  preselectedItem?: string;
}

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  context: EnquiryContext | null;
}

export function EnquiryModal({ isOpen, onClose, context }: EnquiryModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [area, setArea] = useState('');
  const [waterSource, setWaterSource] = useState('Not sure yet');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState<SubmissionResult | null>(null);

  useEffect(() => {
    if (isOpen) {
      setReceipt(null);
      setError('');
      setNotes(context?.preselectedItem ? `Interested in: ${context.preselectedItem}` : '');
    }
  }, [isOpen, context]);

  useEffect(() => {
    if (!isOpen) return;

    const htmlEl = document.documentElement;
    const bodyEl = document.body;
    const prevHtmlOverflow = htmlEl.style.overflow;
    const prevBodyOverflow = bodyEl.style.overflow;
    htmlEl.style.overflow = 'hidden';
    bodyEl.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      htmlEl.style.overflow = prevHtmlOverflow;
      bodyEl.style.overflow = prevBodyOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !context) return null;

  const buildConsultationWhatsAppMessage = () => {
    const lines = [
      `Hello Crown Filters, I would like a consultation (${context.preselectedItem || context.subject}):`,
      name.trim() ? `Name: ${name.trim()}` : '',
      phone.trim() ? `Mobile: ${phone.trim()}` : '',
      `Bengaluru Locality / PIN: ${area.trim() || 'To be shared'}`,
      `Water Source: ${waterSource}`,
      notes.trim() ? `Requirement Notes: ${notes.trim()}` : '',
    ].filter(Boolean);

    return lines.join('\n');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\D/g, '');
    if (name.trim().length < 2) {
      setError('Please enter your name so our team knows who to ask for.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setError('');
    setSubmitting(true);

    // Send filled consultation details straight to registered WhatsApp number synchronously on submit
    const whatsAppUrl = buildWhatsAppLink(buildConsultationWhatsAppMessage());
    window.open(whatsAppUrl, '_blank', 'noopener,noreferrer');
    trackConversionEvent('whatsapp_click', { label: 'enquiry_modal_submit_redirect' });

    try {
      const submissionType =
        context.sourceType === 'service'
          ? 'service_enquiry'
          : context.sourceType === 'brand'
            ? 'brand_enquiry'
            : 'contact_enquiry';

      const result = await submitCrownForm(submissionType, {
        subject: context.subject,
        preselectedItem: context.preselectedItem || null,
        name: name.trim(),
        phone: phone.trim(),
        area: area.trim(),
        waterSource,
        notes: notes.trim(),
      });

      trackConversionEvent(
        context.sourceType === 'service'
          ? 'service_enquiry_click'
          : context.sourceType === 'brand'
            ? 'brand_enquiry_click'
            : 'contact_form_submit',
        {
          label: context.subject,
          service: context.preselectedItem,
        }
      );

      setReceipt(result);
    } catch {
      setError('Unable to record your request right now. Please try WhatsApp below.');
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappMessage = buildConsultationWhatsAppMessage();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overscroll-contain bg-[#073B5C]/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      onClick={onClose}
    >
      <div
        className="crown-surface relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl border border-[#C6DAEA] p-5 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close consultation dialog"
          className="absolute right-4 top-4 rounded-lg p-1.5 text-[#64748B] hover:bg-[#F3F8FA] hover:text-[#073B5C]"
        >
          <X className="h-5 w-5" />
        </button>

        {receipt ? (
          <div className="py-3 text-left">
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#36BFD0]/15 text-[#073B5C]">
              <CheckCircle2 className="h-6 w-6 text-[#1261A0]" />
            </div>
            <h3
              id="enquiry-modal-title"
              className="font-serif text-xl font-bold text-[#073B5C]"
            >
              Consultation Ready on WhatsApp
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
              Reference <span className="font-semibold text-[#073B5C]">{receipt.referenceId}</span>
              . Your details are formatted for our registered WhatsApp number (+91 89197 29694). If
              WhatsApp did not open automatically, click below.
            </p>
            <div className="mt-4 rounded-lg border border-[#DCE7ED] bg-[#F3F8FA] p-3.5 text-xs text-[#64748B]">
              Storage environment:{' '}
              <span className="font-medium text-[#172B3A]">
                {receipt.mode === 'production_supabase'
                  ? 'Live Supabase Production Queue'
                  : 'Interactive Demo Storage (Ready for Backend Credentials)'}
              </span>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppLink(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackConversionEvent('whatsapp_click', { label: 'enquiry_modal_confirmation' })
                }
                className="inline-flex items-center gap-2 rounded-lg bg-[#073B5C] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1261A0]"
              >
                <MessageCircle className="h-4 w-4" />
                Send / Reopen Message on WhatsApp
              </a>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-[#DCE7ED] px-4 py-2.5 text-sm font-semibold text-[#172B3A] hover:bg-[#F3F8FA]"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1261A0]">
              Crown Filters Consultation
            </p>
            <h3
              id="enquiry-modal-title"
              className="mt-1 font-serif text-xl font-bold text-[#073B5C]"
            >
              {context.subject}
            </h3>
            <p className="mt-1.5 text-sm text-[#64748B]">
              Share a few practical details and submit to send directly to our WhatsApp desk (+91
              89197 29694).
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#172B3A]">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rajesh Nair"
                    className="crown-input w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-[#1261A0] focus:ring-2 focus:ring-[#36BFD0]/25"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#172B3A]">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile"
                    className="crown-input w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-[#1261A0] focus:ring-2 focus:ring-[#36BFD0]/25"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#172B3A]">
                    Bengaluru Locality / PIN
                  </label>
                  <input
                    type="text"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    placeholder="e.g. Kasturi Nagar, 560043"
                    className="crown-input w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-[#1261A0] focus:ring-2 focus:ring-[#36BFD0]/25"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#172B3A]">
                    Water Source (if known)
                  </label>
                  <select
                    value={waterSource}
                    onChange={(e) => setWaterSource(e.target.value)}
                    className="crown-input w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-[#1261A0] focus:ring-2 focus:ring-[#36BFD0]/25"
                  >
                    <option value="Not sure yet">Not sure yet</option>
                    <option value="Borewell Water">Borewell Water</option>
                    <option value="Tanker Water">Tanker Water</option>
                    <option value="Municipal Corporation Water">Municipal Corporation Water</option>
                    <option value="Mixed Water Supply">Mixed Water Supply</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#172B3A]">
                  Requirement Notes
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tell us about your current purifier, water scaling, taste, or requirement..."
                  className="crown-input w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-[#1261A0] focus:ring-2 focus:ring-[#36BFD0]/25"
                />
              </div>

              {error && (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                  {error}
                </p>
              )}

              <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#073B5C] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1261A0] disabled:opacity-60"
                >
                  <MessageCircle className="h-4 w-4 text-[#80DDE5]" />
                  {submitting ? 'Submitting...' : 'Submit & Send via WhatsApp'}
                </button>
                <a
                  href={buildWhatsAppLink(whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackConversionEvent('whatsapp_click', { label: 'enquiry_modal_shortcut' })
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#DCE7ED] px-4 py-2.5 text-sm font-semibold text-[#073B5C] hover:bg-[#F3F8FA]"
                >
                  <MessageCircle className="h-4 w-4 text-[#1261A0]" />
                  Ask on WhatsApp
                </a>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
