import { useState, useEffect } from 'react';
import { Maximize2, X } from 'lucide-react';
import { InlineMath, BlockMath } from 'react-katex';

function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  onAnswer,
  selectedAnswer,
  isLastQuestion,
  ...rest
}) {
  const [localSelected, setLocalSelected] = useState(selectedAnswer);
  const [isImageZoomed, setIsImageZoomed] = useState(false);

  useEffect(() => {
    setLocalSelected(selectedAnswer);
  }, [question.id, selectedAnswer]);

  const handleAnswerSelect = (answerId) => {
    setLocalSelected(answerId);
    onAnswer(answerId);
  };

  const getLetter = (index) => String.fromCharCode(65 + index);

  const renderTextWithLatex = (text) => {
    if (!text) return null;

    const parts = text.split(/(\$\$.*?\$\$|\$.*?\$)/g);

    return parts.map((part, index) => {
      if (part.startsWith('$$') && part.endsWith('$$')) {
        const latex = part.slice(2, -2);
        return <BlockMath key={index} math={latex} />;
      } else if (part.startsWith('$') && part.endsWith('$')) {
        const latex = part.slice(1, -1);
        return <InlineMath key={index} math={latex} />;
      } else {
        return <span key={index}>{part}</span>;
      }
    });
  };

  const containsLatex = (text) => text && (text.includes('$') || text.includes('$$'));

  const progressPercent = Math.round((questionNumber / totalQuestions) * 100);

  return (
    <>
      <div
        {...rest}
        tabIndex={-1}
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-6 md:p-8 fade-in focus:outline-none"
      >
        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between text-xs sm:text-sm mb-2">
            <span className="font-medium text-slate-600 dark:text-slate-400 tabular-nums">
              Question {questionNumber} of {totalQuestions}
            </span>
            <span className="font-semibold text-slate-700 dark:text-slate-300 tabular-nums">
              {progressPercent}%
            </span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-sky-700 dark:bg-sky-500 h-1.5 rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Metadata tags */}
        <div className="flex flex-wrap items-center gap-2 mb-5">
          {question.category && (
            <span className="px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300">
              {question.category}
            </span>
          )}
          {question.difficulty && (
            <span
              className={`px-2.5 py-0.5 rounded-md text-xs font-medium capitalize ${
                question.difficulty === 'easy'
                  ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                  : question.difficulty === 'moderate'
                  ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                  : 'bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300'
              }`}
            >
              {question.difficulty}
            </span>
          )}
          {question.language && (
            <span className="px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-xs font-medium text-slate-600 dark:text-slate-400">
              {question.language === 'filipino' ? 'Filipino' : 'English'}
            </span>
          )}
        </div>

        {/* Question Image */}
        {question.src && (
          <div className="mb-6">
            <div className="relative border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden bg-slate-50 dark:bg-slate-950">
              <img
                src={question.src}
                alt={question.imageAlt || 'Question illustration'}
                className="w-full h-auto max-h-96 object-contain cursor-pointer"
                onClick={() => setIsImageZoomed(true)}
                onError={(e) => {
                  e.target.style.display = 'none';
                  console.error(`Failed to load image: ${question.src}`);
                }}
              />
              <button
                type="button"
                onClick={() => setIsImageZoomed(true)}
                className="absolute top-3 right-3 bg-slate-900/75 hover:bg-slate-900 text-white p-2 rounded-md transition-colors cursor-pointer"
                aria-label="Enlarge image"
                title="Enlarge image"
              >
                <Maximize2 className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 text-center">
              Click image to enlarge
            </p>
          </div>
        )}

        {/* Question Text */}
        <div className="mb-6 sm:mb-7 overflow-x-auto">
          <div className="text-slate-900 dark:text-slate-50 text-base sm:text-lg leading-relaxed whitespace-pre-line font-normal break-words">
            {containsLatex(question.text)
              ? renderTextWithLatex(question.text)
              : question.text}
          </div>
        </div>

        {/* Options */}
        <div className="space-y-2.5 mb-6 sm:mb-7" role="radiogroup" aria-label="Answer choices">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
            Select your answer
          </p>
          {question.options &&
            question.options.map((option, index) => {
              const isSelected = localSelected === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => handleAnswerSelect(option.id)}
                  className={`w-full min-h-[48px] p-3 sm:p-3.5 rounded-lg border text-left transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                    isSelected
                      ? 'border-sky-700 bg-sky-50/80 dark:border-sky-500 dark:bg-sky-950/40'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`w-7 h-7 shrink-0 flex items-center justify-center rounded-md text-xs font-semibold transition-colors ${
                        isSelected
                          ? 'bg-sky-700 text-white dark:bg-sky-500 dark:text-slate-950'
                          : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {getLetter(index)}
                    </span>
                    <div className="flex-1 min-w-0 pt-0.5 text-sm sm:text-base text-slate-800 dark:text-slate-100 leading-relaxed break-words overflow-x-auto">
                      {containsLatex(option.text)
                        ? renderTextWithLatex(option.text)
                        : option.text}
                    </div>
                  </div>
                </button>
              );
            })}
        </div>

        {/* Card Footer */}
        <div className="flex justify-between items-center pt-4 border-t border-slate-100 dark:border-slate-800 text-xs sm:text-sm">
          <span className="text-slate-500 dark:text-slate-400 tabular-nums">
            {isLastQuestion
              ? 'Last question'
              : `${totalQuestions - questionNumber} remaining`}
          </span>

          <button
            type="button"
            onClick={() => handleAnswerSelect(null)}
            disabled={!localSelected}
            className={`font-medium transition-colors ${
              !localSelected
                ? 'text-slate-400 dark:text-slate-600 cursor-not-allowed'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer'
            }`}
          >
            Clear Selection
          </button>
        </div>
      </div>

      {/* Image Zoom Modal */}
      {isImageZoomed && question.src && (
        <div
          className="fixed inset-0 bg-slate-950/90 z-50 flex items-center justify-center p-4"
          onClick={() => setIsImageZoomed(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged question image"
        >
          <div
            className="relative max-w-5xl max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={question.src}
              alt={question.imageAlt || 'Question image enlarged'}
              className="max-w-full max-h-[85vh] object-contain rounded-lg bg-white"
            />
            <button
              type="button"
              onClick={() => setIsImageZoomed(false)}
              className="absolute top-3 right-3 bg-slate-900/80 hover:bg-slate-900 text-white p-2 rounded-md transition-colors cursor-pointer"
              aria-label="Close enlarged image"
              title="Close"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
            {question.imageAlt && (
              <p className="text-center text-xs text-slate-300 mt-3">
                {question.imageAlt}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default QuestionCard;
