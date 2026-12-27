import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { usePageSEO } from '../hooks/usePageSEO';

const TermsOfUse = () => {
  usePageSEO({
    title: 'Terms of Use — Mock Reviewer PH',
    description:
      'Review the Terms of Use and educational disclaimer for Mock Reviewer PH, an unofficial Philippine Civil Service Examination practice platform.',
    keywords: 'Mock Reviewer PH terms of use, CSE reviewer disclaimer, unofficial Civil Service mock exam',
    canonicalPath: '/terms'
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
          Terms of Use
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-8 pb-6 border-b border-slate-200 dark:border-slate-800">
          Effective Date: {new Date().toLocaleDateString()}
        </p>

        <div className="space-y-6 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
          <section>
            <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-2">
              1. Nature of Service
            </h2>
            <p>
              Mock Reviewer PH is a free online platform that simulates Civil Service Examination (CSE) mock tests. Questions are sourced from community contributions, older review materials, legal references, and AI-assisted content for educational practice only.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-2">
              2. Educational Purpose Disclaimer
            </h2>
            <p>
              This platform is designed for practice and self-assessment only and is not affiliated with, endorsed by, or connected to the Civil Service Commission (CSC) or any government agency.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-2">
              3. Content Accuracy & Verification
            </h2>
            <p>Users are strongly advised to:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Verify answers through official CSC review materials and authorized textbooks.</li>
              <li>Consult official CSC announcements and updates.</li>
              <li>Understand that AI-assisted content may contain inaccuracies.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-2">
              4. User Responsibility
            </h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>This is a supplementary study tool and not a replacement for official review.</li>
              <li>Mock test performance does not guarantee actual exam results.</li>
              <li>All progress and results are stored locally and may be cleared when browser data is reset.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-2">
              5. Intellectual Property
            </h2>
            <p>
              Mock Reviewer PH grants users a non-commercial, personal license to use this platform for exam preparation purposes.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-2">
              6. Limitation of Liability
            </h2>
            <p>
              The platform is provided &quot;as is&quot; without warranties of any kind. The developers are not liable for inaccuracies in test questions, exam outcomes, technical interruptions, or local data loss.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-2">
              7. Data Privacy
            </h2>
            <p>
              Mock Reviewer PH does not collect personal information. All test results and progress data are stored locally on your device, and you may export your results via PDF or JSON.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-2">
              8. Community Contributions
            </h2>
            <p>
              If you are a content owner and wish to have specific material removed, please contact us directly.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-2">
              9. Updates and Changes
            </h2>
            <p>
              We reserve the right to update these terms and modify platform content without prior notice.
            </p>
          </section>
        </div>

        <div className="mt-8 p-5 bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-lg text-sm">
          <h3 className="font-semibold text-slate-900 dark:text-white mb-1.5">
            Official Civil Service Commission Reference
          </h3>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
            For official exam schedules, guidelines, and announcements, always refer to the{' '}
            <a
              href="https://www.csc.gov.ph"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-700 dark:text-sky-400 hover:underline font-medium"
            >
              official Civil Service Commission website
            </a>
            .
          </p>
        </div>
      </article>
    </main>
  );
};

export default TermsOfUse;
