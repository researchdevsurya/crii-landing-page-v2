import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ShieldCheck, FileCheck2, CheckCircle2 } from "lucide-react";
import SEO from "../../../components/SEO";

export const CriEventConsent = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO
        title="CRII Event Registration Consent | CRII"
        description="Institutional consent, data privacy, and participation terms for schools registering for Career Ready India Initiative (CRII) Career & Guidance Events."
      />

      <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-blue-50/40 pt-20 sm:pt-24 pb-12 sm:pb-20 px-3 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="mb-5 sm:mb-6">
            <Link
              to="/apply"
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors outline-none focus:outline-none focus-visible:outline-none"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Event Registration</span>
            </Link>
          </div>

          <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/80 overflow-hidden">
            <div className="p-5 sm:p-8 lg:p-10 border-b border-slate-100">
              <div className="flex items-start sm:items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
                  <FileCheck2 className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">
                    CRII Event Registration Consent
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Institutional authorization &amp; participation guidelines for
                    CRII School Career &amp; Guidance Events
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-8 lg:p-10 space-y-6 text-sm sm:text-base text-slate-600 leading-relaxed">
              <section className="space-y-2">
                <h2 className="text-base sm:text-lg font-semibold text-slate-800">
                  1. Institutional Authorization
                </h2>
                <p>
                  By submitting the CRII Event Registration form, you confirm
                  that you are the Principal, Head of Institution, or an
                  officially authorized representative of the school, permitted
                  to register the institution and submit student cohort counts
                  for career guidance and psychometric assessment sessions.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-base sm:text-lg font-semibold text-slate-800">
                  2. Event Coordination &amp; Communication Consent
                </h2>
                <p>
                  You grant permission to the Career Ready India Initiative
                  (CRII) coordination team to contact the designated Principal
                  or school representative via official Email and WhatsApp
                  (on the number provided) for:
                </p>
                <ul className="space-y-2 pt-1">
                  <li className="flex items-start gap-2.5 text-sm text-slate-600">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>
                      Confirming event dates, slot scheduling, and campus or
                      online logistics.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5 text-sm text-slate-600">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>
                      Sharing student orientation kits, event passes, and school
                      portal activation instructions.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5 text-sm text-slate-600">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>
                      Providing post-event guidance reports and institutional
                      follow-up support.
                    </span>
                  </li>
                </ul>
              </section>

              <section className="space-y-2">
                <h2 className="text-base sm:text-lg font-semibold text-slate-800">
                  3. Accuracy of Student Cohort Details
                </h2>
                <p>
                  The student counts entered for classes up to 10th and classes
                  11th &amp; 12th are used solely to plan assessment capacity,
                  counsellor allocation, and orientation materials. Approximate
                  figures may be updated later with your assigned CRII
                  coordinator prior to the event date.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-base sm:text-lg font-semibold text-slate-800">
                  4. Data Privacy &amp; Confidentiality
                </h2>
                <p>
                  All institutional and contact information submitted through
                  the registration form is handled strictly for event
                  administration and educational guidance under CRII&apos;s data
                  protection standards. Your contact details will never be sold
                  or shared with unrelated third-party marketers.
                </p>
              </section>

              <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 flex items-start gap-3 text-xs sm:text-sm text-slate-600">
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-800">
                    Questions about event consent?
                  </p>
                  <p className="mt-0.5">
                    Reach out to our team at{" "}
                    <a
                      href="mailto:support@careerreadyindia.com"
                      className="text-blue-600 font-medium hover:underline outline-none focus:outline-none"
                    >
                      support@careerreadyindia.com
                    </a>{" "}
                    before submitting your registration.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/apply"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-colors outline-none focus:outline-none focus-visible:outline-none"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Return to Registration Form</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CriEventConsent;
