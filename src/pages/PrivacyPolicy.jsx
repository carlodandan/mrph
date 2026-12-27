import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { usePageSEO } from '../hooks/usePageSEO';

const PrivacyPolicy = () => {
  usePageSEO({
    title: 'Privacy Policy — Mock Reviewer PH',
    description:
      'Read the Mock Reviewer PH privacy policy. No accounts, no tracking cookies, and all Civil Service Exam review data stays locally in your browser.',
    keywords: 'Mock Reviewer PH privacy policy, local storage exam reviewer, no tracking CSE reviewer',
    canonicalPath: '/privacy'
  });

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>Back to Home</span>
      </Link>

      <article className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-10">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white mb-2">
          Privacy Policy
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-8 pb-6 border-b border-slate-200 dark:border-slate-800">
          Last Updated: {new Date().toLocaleDateString()}
        </p>

        <div className="space-y-6 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
          <section>
            <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-2">
              1. Data Collection Policy
            </h2>
            <p>
              Mock Reviewer PH operates on a strict no-tracking, no-collection principle:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>We do not collect personal information (name, email, address, phone number).</li>
              <li>We do not use cookies for tracking or analytics.</li>
              <li>We do not require registration, login, or account creation.</li>
              <li>We do not store exam results or performance data on external servers.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-2">
              2. Local Data Storage
            </h2>
            <p>All study data is stored exclusively on your device using browser storage:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Mock exam results and scores</li>
              <li>In-progress exam state</li>
              <li>Theme and disclaimer preferences</li>
            </ul>
            <p className="mt-2">
              This data remains on your device and is never transmitted to external servers.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-2">
              3. Third-Party Services
            </h2>
            <p>
              Mock Reviewer PH does not integrate with third-party analytics, advertising, or tracking services.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-2">
              4. Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy to reflect changes in our practices. Continued use of Mock Reviewer PH constitutes acceptance of the updated policy.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-2">
              5. Contact Information
            </h2>
            <p>If you have questions about this Privacy Policy, contact us at:</p>
            <div className="mt-2 p-4 bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-lg text-sm break-words">
              <p>
                <strong className="text-slate-900 dark:text-white">Email:</strong>{' '}
                carlodandan.personal@proton.me
              </p>
              <p className="mt-1">
                <strong className="text-slate-900 dark:text-white">Subject:</strong> Privacy Policy
                Inquiry - Mock Reviewer PH
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-2">
              6. Your Privacy Rights
            </h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Delete all locally stored data at any time by clearing browser storage.</li>
              <li>Use the reviewer completely anonymously.</li>
            </ul>
          </section>
        </div>

        <div className="mt-8 p-5 bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-lg text-sm">
          <h3 className="font-semibold text-slate-900 dark:text-white mb-1.5">
            Data Protection Commitment
          </h3>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
            Your study data belongs to you. Civil Service Exam preparation should remain private, accessible, and free from tracking.
          </p>
        </div>
      </article>
    </main>
  );
};

export default PrivacyPolicy;
