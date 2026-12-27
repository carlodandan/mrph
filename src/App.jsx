import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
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
import './index.css';
import 'katex/dist/katex.min.css';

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
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<TermsOfUse />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
