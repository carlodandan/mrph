import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Exam from './pages/Exam';
import Results from './pages/Results';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfUse from './pages/TermsOfUse';
import ErrorBoundary from './components/ErrorBoundary';
import DisclaimerModal from './components/DisclaimerModal';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Tutorial from './pages/Tutorial';
import { usePageSEO } from './hooks/usePageSEO';
import './index.css';
import 'katex/dist/katex.min.css';

function NotFound() {
  usePageSEO({
    title: 'Page Not Found — Mock Reviewer PH',
    description: 'The requested page could not be found on Mock Reviewer PH.',
    canonicalPath: '/',
    robots: 'noindex, follow'
  });

  return (
    <main className="max-w-md mx-auto px-4 py-20 text-center">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
          404
        </p>
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-white mb-2">
          Page Not Found
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center justify-center px-5 py-2.5 bg-sky-700 hover:bg-sky-800 dark:bg-sky-600 dark:hover:bg-sky-500 text-white rounded-lg text-sm font-medium transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
          <DisclaimerModal />
          <Header />
          <ScrollToTop />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/exam/:type" element={<Exam />} />
              <Route path="/results" element={<Results />} />
              <Route path="/tutorial" element={<Tutorial />} />
              <Route path="/tutorials" element={<Navigate to="/tutorial" replace />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<TermsOfUse />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
