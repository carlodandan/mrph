import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ExamSelection from '../components/ExamSelection';
import { usePageSEO } from '../hooks/usePageSEO';

function Home() {
  const [activeTab, setActiveTab] = useState('about');

  usePageSEO({
    title: 'Mock Reviewer PH — Free Civil Service Exam (CSE) Mock Tests',
    description:
      'Free Philippine Civil Service Exam (CSE) mock reviewer for Professional and Sub-Professional levels. Practice with timed tests, category scores, and answer explanations.',
    keywords:
      'Civil Service Exam reviewer, Philippine Civil Service Exam mock test, CSE Professional reviewer, CSE Sub-Professional reviewer, CSC exam practice test, free civil service reviewer Philippines, RA 6713 reviewer, Philippine Constitution quiz, numerical ability CSE, verbal ability CSE, analytical ability CSE, clerical ability CSE, Mock Reviewer PH',
    canonicalPath: '/'
  });

  const features = [
    {
      title: 'Detailed Explanations',
      description: 'Review every question with answer keys and explanations after each mock exam.'
    },
    {
      title: 'Official Coverage',
      description: 'Structured around Civil Service Commission exam categories for both levels.'
    },
    {
      title: 'Timed Simulation',
      description: 'Practice under realistic exam time limits with live progress tracking.'
    },
    {
      title: 'Private & Local',
      description: 'No account required. Exam progress and results stay on your own device.'
    }
  ];

  const tips = [
    'Review basic grammar, reading comprehension, and vocabulary daily.',
    'Practice numerical operations and word problems without a calculator.',
    'Study the Philippine Constitution, RA 6713, and general information topics.',
    'Take full timed practice tests regularly to build exam pacing.',
    'Use your post-exam category breakdown to focus on weaker areas.'
  ];

  const requirements = [
    'Filipino citizen',
    'At least 18 years old at the time of filing',
    'Of good moral character',
    'No conviction of any offense involving moral turpitude',
    'Not dishonorably discharged from military service or dismissed for cause from civilian position'
  ];

  const tabButtonClass = (tab) =>
    `px-3.5 sm:px-4 py-2.5 text-sm font-medium border-b-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
      activeTab === tab
        ? 'border-sky-700 text-sky-700 dark:border-sky-400 dark:text-sky-400'
        : 'border-transparent text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
    }`;

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6">
      {/* Hero Section */}
      <section className="py-8 sm:py-14 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400 mb-3">
            Philippine Civil Service Examination
          </p>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-4 leading-tight">
            Philippine Civil Service Exam Mock Reviewer
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
            Practice with timed Professional, Sub-Professional, and quick review sessions—complete with category scoring, LaTeX math formatting, and answer explanations.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="#exams"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-sky-700 hover:bg-sky-800 dark:bg-sky-600 dark:hover:bg-sky-500 text-white rounded-lg text-sm font-medium transition-colors"
            >
              <span>Start Free Mock Exam</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <Link
              to="/tutorial"
              className="inline-flex items-center justify-center px-5 py-3 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-lg text-sm font-medium border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              Watch Tutorials
            </Link>
          </div>
        </div>

        {/* Plain Feature Strip */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12 pt-8 border-t border-slate-200/80 dark:border-slate-800/80">
          {features.map((feature) => (
            <div key={feature.title}>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-1">
                {feature.title}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Exam Selection */}
      <div id="exams" className="scroll-mt-20 border-b border-slate-200 dark:border-slate-800">
        <ExamSelection />
      </div>

      {/* Exam Guide Tabs */}
      <section className="py-10">
        <div className="flex border-b border-slate-200 dark:border-slate-800 mb-6 overflow-x-auto">
          <button
            type="button"
            className={tabButtonClass('about')}
            onClick={() => setActiveTab('about')}
          >
            About the Exam
          </button>
          <button
            type="button"
            className={tabButtonClass('tips')}
            onClick={() => setActiveTab('tips')}
          >
            Study Tips
          </button>
          <button
            type="button"
            className={tabButtonClass('requirements')}
            onClick={() => setActiveTab('requirements')}
          >
            Requirements
          </button>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-8">
          {activeTab === 'about' && (
            <div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
                About the Civil Service Exam
              </h3>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6 max-w-3xl">
                The Civil Service Examination (CSE) is conducted by the Philippine Civil Service Commission (CSC) to determine eligibility for appointment to government service positions.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-5 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-2">
                    Professional Level
                  </h4>
                  <ul className="text-sm text-slate-600 dark:text-slate-300 space-y-1.5 list-disc pl-5">
                    <li>For college graduates</li>
                    <li>170 multiple-choice items</li>
                    <li>3.5 hours duration</li>
                    <li>Eligibility for first- and second-level positions</li>
                  </ul>
                </div>
                <div className="p-5 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-2">
                    Sub-Professional Level
                  </h4>
                  <ul className="text-sm text-slate-600 dark:text-slate-300 space-y-1.5 list-disc pl-5">
                    <li>For non-college graduates</li>
                    <li>165 multiple-choice items</li>
                    <li>2.5 hours duration</li>
                    <li>Eligibility for first-level clerical and custodial positions</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'tips' && (
            <div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-5">
                Effective Study Tips
              </h3>
              <ol className="space-y-3 max-w-2xl">
                {tips.map((tip, index) => (
                  <li key={index} className="flex items-baseline gap-3 text-sm sm:text-base text-slate-700 dark:text-slate-300">
                    <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 tabular-nums w-5 shrink-0">
                      0{index + 1}
                    </span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {activeTab === 'requirements' && (
            <div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
                General Examination Requirements
              </h3>
              <ul className="space-y-2 text-sm sm:text-base text-slate-700 dark:text-slate-300 list-disc pl-5 max-w-2xl">
                {requirements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default Home;
