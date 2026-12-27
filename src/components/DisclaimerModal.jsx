import { X } from 'lucide-react';
import { useState, useEffect } from 'react';

function DisclaimerModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [dontShowAgain, setDontShowAgain] = useState(false);

  useEffect(() => {
    const hasAccepted = localStorage.getItem('disclaimerAccepted');
    if (!hasAccepted) {
      setIsOpen(true);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  const handleAccept = () => {
    if (dontShowAgain) {
      localStorage.setItem('disclaimerAccepted', 'true');
    }
    setIsOpen(false);
    document.body.style.overflow = 'auto';
  };

  const handleClose = () => {
    setIsOpen(false);
    document.body.style.overflow = 'auto';
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-[2px] p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="disclaimer-title"
    >
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between px-4 py-4 sm:px-6 sm:py-5 border-b border-slate-200 dark:border-slate-800">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-1">
              Notice
            </p>
            <h2 id="disclaimer-title" className="text-xl font-semibold text-slate-900 dark:text-white">
              Important Disclaimer
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              Please review before starting your practice session.
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close disclaimer"
            className="p-1.5 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 sm:space-y-6 text-sm leading-relaxed">
          <div className="p-4 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/70">
            <h3 className="font-semibold text-amber-950 dark:text-amber-200 mb-1">
              Unofficial Mock Exam / Reviewer Tool
            </h3>
            <p className="text-amber-900 dark:text-amber-300/90">
              Always refer to the official Civil Service Commission website for the most accurate and up-to-date information regarding the Civil Service Examination.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
              Question Sources
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
                <h4 className="font-semibold text-slate-900 dark:text-white mb-1">
                  AI-Generated Questions
                </h4>
                <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">
                  Some questions are generated via AI models including Gemini, DeepSeek, and ChatGPT, and may require additional verification.
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
                <h4 className="font-semibold text-slate-900 dark:text-white mb-1">
                  Community & Social Media
                </h4>
                <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">
                  Collected from social media groups, online forums, and user submissions from various sources.
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
                <h4 className="font-semibold text-slate-900 dark:text-white mb-1">
                  Review Center Materials
                </h4>
                <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">
                  Compiled from older review materials from various review centers and practice books.
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
                <h4 className="font-semibold text-slate-900 dark:text-white mb-1">
                  Legal References
                </h4>
                <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">
                  Based on RA 6713, the Philippine Constitution, and other relevant laws and regulations.
                </p>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
            <h4 className="font-semibold text-slate-900 dark:text-white mb-2">
              Please Keep in Mind
            </h4>
            <ul className="space-y-1.5 text-slate-600 dark:text-slate-300 list-disc pl-5">
              <li>
                <strong className="text-slate-900 dark:text-white">Practice only:</strong> Not affiliated with the Civil Service Commission.
              </li>
              <li>
                <strong className="text-slate-900 dark:text-white">Accuracy not guaranteed:</strong> Questions may contain errors or outdated information.
              </li>
              <li>
                <strong className="text-slate-900 dark:text-white">Always verify:</strong> Cross-check with official CSC announcements and materials, and report inconsistencies if found.
              </li>
            </ul>
          </div>

          <label className="flex items-start gap-3 p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
            <input
              type="checkbox"
              checked={dontShowAgain}
              onChange={(e) => setDontShowAgain(e.target.checked)}
              className="w-4 h-4 mt-0.5 rounded border-slate-300 text-sky-700 focus:ring-sky-600 cursor-pointer"
            />
            <div>
              <span className="block font-medium text-slate-900 dark:text-white">
                Don&apos;t show this message again
              </span>
              <span className="block text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Your preference is saved locally in your browser.
              </span>
            </div>
          </label>
        </div>

        {/* Footer */}
        <div className="px-4 py-3.5 sm:px-6 sm:py-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900 flex flex-col sm:flex-row gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => window.open('https://csc.gov.ph', '_blank', 'noopener,noreferrer')}
            className="flex-1 min-h-[44px] py-2.5 px-4 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-lg text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Official CSC Website
          </button>
          <button
            type="button"
            onClick={handleAccept}
            className="flex-1 min-h-[44px] py-2.5 px-4 bg-sky-700 hover:bg-sky-800 dark:bg-sky-600 dark:hover:bg-sky-500 text-white rounded-lg text-sm font-medium transition-colors cursor-pointer"
          >
            I Understand & Accept
          </button>
        </div>
      </div>
    </div>
  );
}

export default DisclaimerModal;
