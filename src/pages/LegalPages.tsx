import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SeoHead } from '../components/SeoHead';

export function PrivacyPolicyPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Privacy Policy', path: '/privacy-policy' },
  ];

  return (
    <>
      <SeoHead
        title="Privacy Policy | Crown Filters"
        description="Read how Crown Filters handles enquiry details, questionnaire submissions, analytics placeholders, and customer privacy."
        canonicalPath="/privacy-policy"
        breadcrumbs={breadcrumbs}
      />
      <PageHeader
        eyebrow="Legal & Privacy"
        title="Privacy Policy"
        subtitle="How Crown Filters handles information shared through consultations, water assessments, and launch update signups."
        breadcrumbs={breadcrumbs}
      />
      <section className="bg-transparent py-10 sm:py-14">
        <div className="mx-auto max-w-4xl space-y-6 px-4 text-sm leading-relaxed text-[#172B3A] sm:px-6 lg:px-8">
          <div className="space-y-2">
            <h2 className="font-[Manrope] text-xl font-bold text-[#073B5C]">
              1. Information We Collect
            </h2>
            <p>
              When you submit the Find Your Filter questionnaire, consultation form, commercial
              enquiry, or launch-update request, we collect only the details you choose to enter,
              such as your name, mobile number, optional email address, Bengaluru locality/PIN
              code, water source observations, and service notes.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="font-[Manrope] text-xl font-bold text-[#073B5C]">
              2. How Information Is Used
            </h2>
            <p>
              Your responses are used solely to review your water purification or softening
              requirements, arrange requested consultations or technician visits, and respond to
              service enquiries. We do not sell customer contact records to unrelated third parties.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="font-[Manrope] text-xl font-bold text-[#073B5C]">
              3. Demo Mode vs Production Storage
            </h2>
            <p>
              When deployed with verified backend credentials, form submissions are stored securely
              in our production database queue. If accessed in interactive demonstration mode before
              backend activation, submissions are stored locally inside your browser&apos;s storage
              and kept separate from production databases.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="font-[Manrope] text-xl font-bold text-[#073B5C]">
              4. Analytics &amp; Measurement
            </h2>
            <p>
              Conversion metrics (such as form completion or WhatsApp button interactions) are
              prepared for Google Analytics 4 and Google Tag Manager integration once verified
              tracking IDs are configured by the site owner.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export function TermsPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Terms & Conditions', path: '/terms-and-conditions' },
  ];

  return (
    <>
      <SeoHead
        title="Terms & Conditions | Crown Filters"
        description="Terms governing Crown Filters consultation guidance, multi-brand trademark notices, and water purification advisory information."
        canonicalPath="/terms-and-conditions"
        breadcrumbs={breadcrumbs}
      />
      <PageHeader
        eyebrow="Legal & Advisory Terms"
        title="Terms & Conditions"
        subtitle="Clear terms governing website guidance, preliminary questionnaire output, and third-party brand trademarks."
        breadcrumbs={breadcrumbs}
      />
      <section className="bg-transparent py-10 sm:py-14">
        <div className="mx-auto max-w-4xl space-y-6 px-4 text-sm leading-relaxed text-[#172B3A] sm:px-6 lg:px-8">
          <div className="space-y-2">
            <h2 className="font-[Manrope] text-xl font-bold text-[#073B5C]">
              1. Preliminary Filtration Suggestions
            </h2>
            <p>
              Guidance displayed by the Find Your Filter tool represents preliminary technical
              orientation based solely on user-reported observations. Visual clarity, taste, or
              odor cannot confirm microbiological or chemical safety. Final purifier or treatment
              specifications depend on verified water testing (TDS, hardness, and site inspection).
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="font-[Manrope] text-xl font-bold text-[#073B5C]">
              2. Brand Trademarks &amp; Independence
            </h2>
            <p>
              Water purifier brand names, logos, and product images referenced on Crown Filters
              remain the property of their respective trademark owners. Unless explicitly verified
              in writing, Crown Filters presents multi-brand comparative guidance independently
              without claiming official manufacturer authorisation.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="font-[Manrope] text-xl font-bold text-[#073B5C]">
              3. Business Details &amp; Service Coverage
            </h2>
            <p>
              Crown Filters operates from 369/1, 4th Cross, B. Channasandra Outer Ring Road, bridge,
              near Ramamurthy Nagar, Bengaluru, Karnataka 560043. Additional locality coverage and
              Google Business Profile references remain editable until confirmed directly by Crown
              Filters management.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found | Crown Filters"
        description="The requested page could not be found on Crown Filters."
        canonicalPath="/404"
      />
      <section className="flex min-h-[60vh] items-center justify-center bg-transparent px-4 py-20">
        <div className="crown-surface max-w-md rounded-xl border border-[#C6DAEA] p-8 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1261A0]">404</p>
          <h1 className="mt-2 font-[Manrope] text-2xl font-bold text-[#073B5C]">
            This Page Isn&apos;t in the Flow
          </h1>
          <p className="mt-2 text-sm text-[#64748B]">
            The page you opened may have moved. You can return home or jump directly into our
            interactive filter finder.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#073B5C] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#1261A0]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
            </Link>
            <Link
              to="/find-your-filter"
              className="rounded-lg border border-[#DCE7ED] px-4 py-2.5 text-xs font-semibold text-[#073B5C] hover:bg-[#F3F8FA]"
            >
              Find Your Filter
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

