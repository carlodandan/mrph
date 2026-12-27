import { FaGithub } from 'react-icons/fa6';
import { SiKofi } from 'react-icons/si';
import { Link } from 'react-router-dom';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col items-center text-center gap-4">
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">
            Unofficial mock exam and reviewer tool. Always refer to the official Civil Service Commission website for authoritative announcements and guidelines.
          </p>

          <div className="flex flex-wrap justify-center items-center gap-x-5 gap-y-2 text-sm">
            <a
              href="https://github.com/carlodandan/mrph"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <FaGithub className="w-4 h-4" aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <a
              href="https://ko-fi.com/L4L23X7F6"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <SiKofi className="w-4 h-4" aria-hidden="true" />
              <span>Support on Ko-fi</span>
            </a>

            <Link
              to="/privacy"
              className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms"
              className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              Terms of Use
            </Link>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            © {currentYear} Mock Reviewer PH. Built by{' '}
            <a
              href="https://github.com/carlodandan"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-slate-700 dark:text-slate-200 hover:underline"
            >
              Carlo Dandan
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
