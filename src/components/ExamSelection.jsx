import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

function ExamSelection() {
  const exams = [
    {
      id: 'professional',
      title: 'Professional Level',
      description: 'For college graduates. Covers Numerical, Analytical, Verbal, and General Information.',
      items: 170,
      duration: '3.5 hours',
      difficulty: 'Advanced'
    },
    {
      id: 'subprofessional',
      title: 'Sub-Professional Level',
      description: 'For non-college graduates. Covers Numerical, Clerical, Verbal, and General Information.',
      items: 165,
      duration: '2.5 hours',
      difficulty: 'Intermediate'
    },
    {
      id: 'practice',
      title: 'Quick Practice',
      description: 'Short 60-item mixed test combining both Professional and Sub-Professional coverage.',
      items: 60,
      duration: '30 mins',
      difficulty: 'All Levels'
    }
  ];

  return (
    <section className="py-10">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400 mb-2">
          Mock Examinations
        </p>
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white mb-2">
          Choose Your Exam Type
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
          Select the Civil Service Exam level that matches your qualifications and preparation goal.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        {exams.map((exam) => (
          <Link
            key={exam.id}
            to={`/exam/${exam.id}`}
            className="group flex flex-col justify-between bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-sky-600 dark:hover:border-sky-500 rounded-xl p-6 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="inline-block px-2.5 py-0.5 text-xs font-medium rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  {exam.difficulty}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {exam.items} items · {exam.duration}
                </span>
              </div>

              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2 group-hover:text-sky-700 dark:group-hover:text-sky-400 transition-colors">
                {exam.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                {exam.description}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-sm font-medium text-sky-700 dark:text-sky-400">
              <span>Start Exam</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </div>
          </Link>
        ))}
      </div>

      <p className="mt-6 text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-3xl">
        Note: Questions are compiled from AI-assisted items (Gemini, DeepSeek, ChatGPT), community groups, and older review materials. If you notice any inaccuracy or inconsistency, please submit a report.
      </p>
    </section>
  );
}

export default ExamSelection;
