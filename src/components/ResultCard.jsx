import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

function ResultCard({ result }) {
  const [expandedQuestions, setExpandedQuestions] = useState({});

  const percentage = Math.round((result.score / result.totalQuestions) * 100);
  const hasEvaluations = result.evaluations && result.evaluations.length > 0;
  const allExpanded =
    hasEvaluations &&
    result.evaluations.every((evalItem, index) => expandedQuestions[evalItem.questionId || index]);

  const getScoreTextColor = (pct) => {
    if (pct >= 80) return 'text-emerald-700 dark:text-emerald-400';
    if (pct >= 60) return 'text-amber-700 dark:text-amber-400';
    return 'text-red-700 dark:text-red-400';
  };

  const getScoreStrokeColor = (pct) => {
    if (pct >= 80) return '#059669';
    if (pct >= 60) return '#d97706';
    return '#dc2626';
  };

  const getExamLabel = (examType) => {
    if (examType === 'professional') return 'Professional Level';
    if (examType === 'subprofessional') return 'Sub-Professional Level';
    return 'Quick Practice';
  };

  const toggleQuestion = (questionId) => {
    setExpandedQuestions((prev) => ({
      ...prev,
      [questionId]: !prev[questionId]
    }));
  };

  const toggleAllQuestions = () => {
    if (allExpanded) {
      setExpandedQuestions({});
    } else {
      const all = result.evaluations.reduce((acc, evalItem, index) => {
        acc[evalItem.questionId || index] = true;
        return acc;
      }, {});
      setExpandedQuestions(all);
    }
  };

  const circumference = 2 * Math.PI * 42;
  const dashOffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-6 md:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
            Examination Summary
          </p>
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
            {getExamLabel(result.examType)}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Completed on {new Date(result.date).toLocaleDateString()}
          </p>
        </div>

        <span
          className={`inline-flex items-center self-start sm:self-auto px-3 py-1 rounded-md text-xs font-semibold ${
            percentage >= 80
              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-900'
              : percentage >= 60
              ? 'bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-900'
              : 'bg-red-50 text-red-700 border border-red-200 dark:bg-red-950/60 dark:text-red-300 dark:border-red-900'
          }`}
        >
          {percentage >= 80 ? 'Passing Rate (80%+)' : percentage >= 60 ? 'Fair Performance' : 'Needs Review'}
        </span>
      </div>

      {/* Score Overview */}
      <div className="grid md:grid-cols-3 gap-6 items-center mb-8">
        <div className="flex justify-center">
          <div className="relative w-40 h-40">
            <svg className="w-40 h-40 -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                className="stroke-slate-200 dark:stroke-slate-800"
                strokeWidth="7"
              />
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke={getScoreStrokeColor(percentage)}
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={`text-3xl font-bold tabular-nums ${getScoreTextColor(percentage)}`}>
                {percentage}%
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">Overall Score</span>
            </div>
          </div>
        </div>

        <div className="md:col-span-2 grid grid-cols-2 gap-3">
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Correct Answers</p>
            <p className="text-2xl font-semibold text-slate-900 dark:text-white tabular-nums">
              {result.score}
            </p>
          </div>
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Total Items</p>
            <p className="text-2xl font-semibold text-slate-900 dark:text-white tabular-nums">
              {result.totalQuestions}
            </p>
          </div>
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Time Taken</p>
            <p className="text-2xl font-semibold text-slate-900 dark:text-white tabular-nums">
              {result.timeTaken}
            </p>
          </div>
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Answered</p>
            <p className="text-2xl font-semibold text-slate-900 dark:text-white tabular-nums">
              {result.answersCount || 0}/{result.totalQuestions}
            </p>
          </div>
        </div>
      </div>

      {/* Verdict */}
      <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 mb-8">
        <p className="text-sm text-slate-700 dark:text-slate-300">
          {percentage >= 80
            ? 'Strong performance. You are on track for the Civil Service Examination passing threshold.'
            : percentage >= 60
            ? 'Solid effort. Review the missed items below to strengthen your weaker categories.'
            : 'Needs further review. Focus on core concepts in the lower-scoring categories and try another timed set.'}
        </p>
      </div>

      {/* Category Performance */}
      {result.categoryScores && (
        <div className="mb-8">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
            Category Performance
          </h3>
          <div className="space-y-3">
            {Object.entries(result.categoryScores).map(([category, scores]) => {
              const categoryPercentage = Math.round((scores.correct / scores.total) * 100);
              return (
                <div
                  key={category}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-2 border-b border-slate-100 dark:border-slate-800/80 last:border-b-0"
                >
                  <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                    {category}
                  </span>
                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
                      {scores.correct}/{scores.total}
                    </span>
                    <div className="flex-1 sm:flex-none sm:w-32 bg-slate-200 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
                      <div
                        className={`h-1.5 rounded-full ${
                          categoryPercentage >= 80
                            ? 'bg-emerald-600 dark:bg-emerald-500'
                            : categoryPercentage >= 60
                            ? 'bg-amber-500'
                            : 'bg-red-600 dark:bg-red-500'
                        }`}
                        style={{ width: `${categoryPercentage}%` }}
                      />
                    </div>
                    <span
                      className={`text-xs font-semibold tabular-nums w-10 text-right ${getScoreTextColor(categoryPercentage)}`}
                    >
                      {categoryPercentage}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Question Review Section */}
      {hasEvaluations && (
        <div className="mb-8">
          <div className="flex items-center justify-between gap-4 mb-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Question Review
            </h3>
            <button
              type="button"
              onClick={toggleAllQuestions}
              className="text-xs font-medium text-sky-700 dark:text-sky-400 hover:underline cursor-pointer"
            >
              {allExpanded ? 'Collapse All' : 'Expand All'}
            </button>
          </div>

          <div className="space-y-2.5">
            {result.evaluations.map((evaluation, index) => {
              const key = evaluation.questionId || index;
              const isExpanded = !!expandedQuestions[key];
              const isCorrect = evaluation.isCorrect;
              const question = evaluation.question;

              return (
                <div
                  key={key}
                  className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleQuestion(key)}
                    aria-expanded={isExpanded}
                    className="w-full px-4 py-3.5 flex items-center justify-between gap-4 text-left hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors cursor-pointer"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                          Q{index + 1}
                        </span>
                        <span
                          className={`text-xs font-medium px-2 py-0.5 rounded ${
                            isCorrect
                              ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                              : 'bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300'
                          }`}
                        >
                          {isCorrect ? 'Correct' : 'Incorrect'}
                        </span>
                        {question?.category && (
                          <span className="text-xs text-slate-500 dark:text-slate-400">
                            {question.category}
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-medium text-slate-800 dark:text-slate-100 line-clamp-2 sm:truncate">
                        {question?.text}
                      </p>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 shrink-0 text-slate-400" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-4 h-4 shrink-0 text-slate-400" aria-hidden="true" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 space-y-4 text-sm">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                          Question
                        </p>
                        <p className="text-slate-900 dark:text-slate-100 whitespace-pre-line leading-relaxed">
                          {question?.text}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                          Options
                        </p>
                        <div className="space-y-1.5">
                          {question?.options?.map((option, optIndex) => {
                            const isUserAnswer = evaluation.userAnswer === option.id;
                            const isCorrectAnswer = question.correctAnswer === option.id;
                            const letter = String.fromCharCode(65 + optIndex);

                            return (
                              <div
                                key={option.id}
                                className={`px-3 py-2.5 rounded-md border flex flex-wrap sm:flex-nowrap items-start sm:items-center gap-2.5 sm:gap-3 ${
                                  isCorrectAnswer
                                    ? 'bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800'
                                    : isUserAnswer && !isCorrectAnswer
                                    ? 'bg-red-50/80 dark:bg-red-950/40 border-red-300 dark:border-red-800'
                                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                                }`}
                              >
                                <span
                                  className={`w-6 h-6 shrink-0 flex items-center justify-center rounded text-xs font-semibold ${
                                    isCorrectAnswer
                                      ? 'bg-emerald-600 text-white'
                                      : isUserAnswer && !isCorrectAnswer
                                      ? 'bg-red-600 text-white'
                                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                                  }`}
                                >
                                  {letter}
                                </span>
                                <span className="flex-1 min-w-0 text-slate-800 dark:text-slate-100 break-words">
                                  {option.text}
                                </span>
                                {isUserAnswer && (
                                  <span className="text-xs font-medium text-slate-600 dark:text-slate-300 shrink-0">
                                    Your choice
                                  </span>
                                )}
                                {isCorrectAnswer && !isUserAnswer && (
                                  <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400 shrink-0">
                                    Correct
                                  </span>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {question?.explanation && (
                        <div className="p-3.5 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                          <p className="text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400 mb-1">
                            Explanation
                          </p>
                          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                            {question.explanation}
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Bottom Actions */}
      <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
        {hasEvaluations && (
          <button
            type="button"
            onClick={toggleAllQuestions}
            className="flex-1 py-2.5 px-4 bg-sky-700 hover:bg-sky-800 dark:bg-sky-600 dark:hover:bg-sky-500 text-white rounded-lg text-sm font-medium transition-colors cursor-pointer"
          >
            {allExpanded ? 'Collapse All Explanations' : 'Expand All Explanations'}
          </button>
        )}
        <button
          type="button"
          onClick={() => (window.location.href = '/')}
          className="px-5 py-2.5 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-lg text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          Take Another Test
        </button>
      </div>
    </div>
  );
}

export default ResultCard;
