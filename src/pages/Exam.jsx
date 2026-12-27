import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import QuestionCard from '../components/QuestionCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { examService } from '../services/examService';
import { usePageSEO } from '../hooks/usePageSEO';

const EXAM_SEO_META = {
  professional: {
    title: 'CSE Professional Level Mock Exam (170 Items) — Mock Reviewer PH',
    description:
      'Take a free 170-item, 3.5-hour Philippine Civil Service Exam Professional Level mock test covering Numerical, Analytical, Verbal Ability, Philippine Constitution, and RA 6713.',
    keywords:
      'CSE Professional mock exam, Civil Service Professional reviewer, 170 items CSE practice test, analytical ability CSE, numerical ability CSE, verbal ability CSE',
    heading: 'Civil Service Exam — Professional Level'
  },
  subprofessional: {
    title: 'CSE Sub-Professional Level Mock Exam (165 Items) — Mock Reviewer PH',
    description:
      'Take a free 165-item, 2.5-hour Philippine Civil Service Exam Sub-Professional Level mock test covering Numerical, Clerical, Verbal Ability, and General Information.',
    keywords:
      'CSE Sub-Professional mock exam, Civil Service Sub-Professional reviewer, 165 items CSE practice test, clerical ability CSE, spelling filing CSE',
    heading: 'Civil Service Exam — Sub-Professional Level'
  },
  practice: {
    title: 'CSE Quick Practice Mock Test (60 Items) — Mock Reviewer PH',
    description:
      'Take a free 60-item, 30-minute Civil Service Exam quick practice test combining Professional and Sub-Professional questions with instant explanations.',
    keywords:
      'CSE quick practice test, Civil Service 60 item quiz, free CSC practice exam, mixed CSE reviewer Philippines',
    heading: 'Civil Service Exam — Quick Practice Test'
  }
};

function Exam() {
  const { type } = useParams();
  const navigate = useNavigate();

  const seoMeta = EXAM_SEO_META[type] || EXAM_SEO_META.practice;
  usePageSEO({
    title: seoMeta.title,
    description: seoMeta.description,
    keywords: seoMeta.keywords,
    canonicalPath: `/exam/${type || 'practice'}`
  });

  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [categoryProgress, setCategoryProgress] = useState({});
  const [examConfig, setExamConfig] = useState(null);
  const timerRef = useRef(null);
  const hasShownContinuePrompt = useRef(false);

  const updateCategoryProgress = (questionsList, currentAnswers) => {
    const progress = {};

    questionsList.forEach((q) => {
      if (!progress[q.category]) {
        progress[q.category] = { total: 0, answered: 0 };
      }

      progress[q.category].total++;

      if (currentAnswers[q.id]) {
        progress[q.category].answered++;
      }
    });

    setCategoryProgress(progress);
  };

  const saveProgress = (
    currentTime,
    currentQuestions = questions,
    currentAnswers = answers,
    currentIndex = currentQuestion
  ) => {
    const progress = {
      questions: currentQuestions,
      answers: currentAnswers,
      currentQuestion: currentIndex,
      timeRemaining: currentTime,
      examType: type,
      timestamp: Date.now()
    };

    examService.saveProgress(type, progress);
  };

  const generateNewExam = async (isMounted = true) => {
    if (!isMounted) return;

    setIsLoading(true);

    try {
      await examService.initialize();

      const examQuestions = await examService.generateExam(type);

      if (examQuestions.length === 0) {
        throw new Error(
          'No questions were generated. Please check if JSON files exist and contain valid questions.'
        );
      }

      if (isMounted) {
        setQuestions(examQuestions);

        updateCategoryProgress(examQuestions, {});

        const timeLimit = examService.getAdaptedTimeLimit(type, examQuestions.length);
        setTimeRemaining(timeLimit);

        setExamConfig((prev) => ({
          ...prev,
          totalQuestions: examQuestions.length,
          timeLimit
        }));

        saveProgress(timeLimit, examQuestions, {}, 0);
      }
    } catch (error) {
      console.error('Failed to generate exam:', error);
      alert(
        `Failed to load exam questions: ${error.message}. Please check the console for details.`
      );
      if (isMounted) {
        navigate('/');
      }
    } finally {
      if (isMounted) {
        setIsLoading(false);
      }
    }
  };

  // Focus question card when ready
  useEffect(() => {
    if (!isLoading && questions.length > 0) {
      const questionCard = document.querySelector('[data-question-card]');
      if (questionCard) {
        questionCard.focus({ preventScroll: true });
      }
    }
  }, [isLoading, questions]);

  // Initialize exam
  useEffect(() => {
    let isMounted = true;

    const initializeExam = async () => {
      if (hasShownContinuePrompt.current) return;

      const savedProgress = examService.loadProgress(type);

      if (savedProgress) {
        hasShownContinuePrompt.current = true;

        const continueExam = window.confirm(
          'You have an exam in progress. Would you like to continue?'
        );

        if (continueExam && isMounted) {
          setQuestions(savedProgress.questions || []);
          setAnswers(savedProgress.answers || {});
          setCurrentQuestion(savedProgress.currentQuestion || 0);
          setTimeRemaining(savedProgress.timeRemaining || 0);

          let totalQuestions;
          let categories = [];

          if (type === 'practice') {
            totalQuestions = savedProgress.questions?.length || 60;
          } else {
            categories = examService.getExamCategories(type);
            totalQuestions = savedProgress.questions?.length || categories.length * 20;
          }

          setExamConfig({
            totalQuestions,
            timeLimit:
              savedProgress.timeRemaining ||
              examService.getAdaptedTimeLimit(type, totalQuestions),
            categories: type === 'practice' ? 6 : categories.length
          });

          updateCategoryProgress(
            savedProgress.questions || [],
            savedProgress.answers || {}
          );

          setIsLoading(false);
          return;
        } else if (isMounted) {
          examService.clearProgress(type);
          hasShownContinuePrompt.current = false;
        }
      }

      let totalQuestions;
      let categoriesCount;
      let categories = [];

      if (type === 'practice') {
        totalQuestions = 60;
        categoriesCount = 6;
      } else {
        categories = examService.getExamCategories(type);
        totalQuestions = categories.reduce((sum, category) => {
          return sum + (category === 'General Information' ? 10 : 20);
        }, 0);
        categoriesCount = categories.length;
      }

      if (isMounted) {
        setExamConfig({
          totalQuestions,
          timeLimit: examService.getAdaptedTimeLimit(type, totalQuestions),
          categories: categoriesCount
        });
      }

      await generateNewExam(isMounted);
    };

    initializeExam();

    return () => {
      isMounted = false;
    };
  }, [type]);

  const formatTime = (seconds) => {
    const safeSeconds = Math.max(0, seconds);
    const hours = Math.floor(safeSeconds / 3600);
    const mins = Math.floor((safeSeconds % 3600) / 60);
    const secs = safeSeconds % 60;

    if (hours > 0) {
      return `${hours}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSubmitExam = () => {
    if (questions.length === 0 || !examConfig) return;

    examService.clearProgress(type);

    const { score, total, percentage, evaluations } = examService.calculateScore(
      questions,
      answers
    );
    const categoryScores = examService.calculateCategoryScores(questions, answers);

    const result = {
      examType: type,
      score,
      totalQuestions: total,
      percentage,
      timeTaken: formatTime(examConfig.timeLimit - timeRemaining),
      date: new Date().toISOString(),
      categoryScores,
      evaluations,
      answersCount: Object.values(answers).filter(Boolean).length
    };

    localStorage.setItem('lastExamResult', JSON.stringify(result));

    navigate('/results');
  };

  // Timer management
  useEffect(() => {
    if (timeRemaining <= 0 || questions.length === 0 || !examConfig) return;

    timerRef.current = setInterval(() => {
      setTimeRemaining((prev) => {
        const newTime = prev - 1;

        if (newTime % 30 === 0) {
          saveProgress(newTime);
        }

        if (newTime <= 0) {
          clearInterval(timerRef.current);
          handleSubmitExam();
          return 0;
        }
        return newTime;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [timeRemaining, questions, examConfig]);

  const handleAnswer = (questionId, answerId) => {
    const newAnswers = {
      ...answers,
      [questionId]: answerId
    };

    setAnswers(newAnswers);
    updateCategoryProgress(questions, newAnswers);
    saveProgress(timeRemaining, questions, newAnswers, currentQuestion);
  };

  const handleNextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      const nextIndex = currentQuestion + 1;
      setCurrentQuestion(nextIndex);
      saveProgress(timeRemaining, questions, answers, nextIndex);
    }
  };

  const handlePrevQuestion = () => {
    if (currentQuestion > 0) {
      const prevIndex = currentQuestion - 1;
      setCurrentQuestion(prevIndex);
      saveProgress(timeRemaining, questions, answers, prevIndex);
    }
  };

  const getCurrentCategory = () => {
    if (questions.length === 0) return '';
    return questions[currentQuestion]?.category || '';
  };

  const getAnsweredCount = () => {
    return Object.values(answers).filter(Boolean).length;
  };

  if (isLoading) {
    return <LoadingSpinner message="Loading exam questions..." />;
  }

  if (questions.length === 0) {
    return (
      <main className="max-w-md mx-auto px-4 py-16 text-center">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-red-600 dark:text-red-400 mb-2">
            Error
          </p>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
            No Questions Available
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
            Failed to load exam questions. Please try again.
          </p>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="px-5 py-2.5 bg-sky-700 hover:bg-sky-800 dark:bg-sky-600 dark:hover:bg-sky-500 text-white rounded-lg text-sm font-medium transition-colors cursor-pointer"
          >
            Return to Home
          </button>
        </div>
      </main>
    );
  }

  const currentQ = questions[currentQuestion];
  const isLastQuestion = currentQuestion === questions.length - 1;
  const answeredCount = getAnsweredCount();

  if (!examConfig) {
    return <LoadingSpinner message="Loading exam configuration..." />;
  }

  const timeUsedPercent = Math.min(
    100,
    Math.max(0, ((examConfig.timeLimit - timeRemaining) / examConfig.timeLimit) * 100)
  );
  const answeredPercent = Math.round((answeredCount / questions.length) * 100);
  const isLowTime = timeRemaining < 300;

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-4 sm:py-8">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 sm:pb-6 mb-5 sm:mb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-1.5 self-start text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Back to Home</span>
          </button>

          <span className="hidden sm:inline text-slate-300 dark:text-slate-700" aria-hidden="true">
            /
          </span>

          <h1 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white truncate">
            {seoMeta.heading}
          </h1>
        </div>

        {/* Timer */}
        <div
          className={`inline-flex items-center justify-between sm:justify-start gap-2 w-full sm:w-auto px-3.5 py-2 rounded-lg border tabular-nums ${
            isLowTime
              ? 'bg-red-50 border-red-200 text-red-700 dark:bg-red-950/60 dark:border-red-900 dark:text-red-300'
              : 'bg-white border-slate-200 text-slate-900 dark:bg-slate-900 dark:border-slate-800 dark:text-white'
          }`}
        >
          <span className="text-xs font-medium uppercase tracking-wider opacity-70">
            Time Left
          </span>
          <span className="text-base font-semibold">{formatTime(timeRemaining)}</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row gap-6 mb-6">
        {/* Left Column - Question Card */}
        <div className="lg:w-2/3">
          <QuestionCard
            question={currentQ}
            questionNumber={currentQuestion + 1}
            totalQuestions={questions.length}
            onAnswer={(answerId) => handleAnswer(currentQ.id, answerId)}
            selectedAnswer={answers[currentQ.id]}
            isLastQuestion={isLastQuestion}
            data-question-card
          />
        </div>

        {/* Right Column - Controls & Progress */}
        <div className="lg:w-1/3 space-y-5">
          {/* Navigation & Submit */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-3">
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handlePrevQuestion}
                disabled={currentQuestion === 0}
                className={`min-h-[44px] px-3.5 py-2.5 rounded-lg text-sm font-medium border transition-colors ${
                  currentQuestion === 0
                    ? 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed'
                    : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer'
                }`}
              >
                Previous
              </button>

              <button
                type="button"
                onClick={handleNextQuestion}
                disabled={currentQuestion === questions.length - 1}
                className={`min-h-[44px] px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  currentQuestion === questions.length - 1
                    ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed'
                    : 'bg-sky-700 hover:bg-sky-800 dark:bg-sky-600 dark:hover:bg-sky-500 text-white cursor-pointer'
                }`}
              >
                Next
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                if (window.confirm('Are you sure you want to submit the exam?')) {
                  handleSubmitExam();
                }
              }}
              className="w-full min-h-[44px] px-4 py-2.5 bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white rounded-lg text-sm font-medium transition-colors cursor-pointer"
            >
              Submit Exam
            </button>
          </div>

          {/* Exam Progress */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Exam Progress
            </h3>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs text-slate-600 dark:text-slate-300 mb-1.5 tabular-nums">
                  <span>Questions Answered</span>
                  <span className="font-medium">
                    {answeredCount}/{questions.length}
                  </span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-emerald-600 dark:bg-emerald-500 h-1.5 rounded-full transition-all duration-300"
                    style={{ width: `${answeredPercent}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs text-slate-600 dark:text-slate-300 mb-1.5 tabular-nums">
                  <span>Time Used</span>
                  <span className="font-medium">
                    {formatTime(examConfig.timeLimit - timeRemaining)}
                  </span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-slate-700 dark:bg-slate-400 h-1.5 rounded-full transition-all duration-300"
                    style={{ width: `${timeUsedPercent}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Current Category</p>
              <p className="text-sm font-medium text-slate-900 dark:text-white">
                {getCurrentCategory()}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
                <div className="text-xl font-semibold text-slate-900 dark:text-white tabular-nums">
                  {answeredCount}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Answered</div>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
                <div className="text-xl font-semibold text-slate-900 dark:text-white tabular-nums">
                  {questions.length - answeredCount}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Remaining</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Question Navigator */}
      <section className="mb-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Question Navigator
          </h4>
          <div className="flex flex-wrap gap-4 text-xs text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-sky-700 dark:bg-sky-500" />
              Current
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-emerald-100 border border-emerald-400 dark:bg-emerald-950 dark:border-emerald-700" />
              Answered
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-slate-100 border border-slate-300 dark:bg-slate-800 dark:border-slate-700" />
              Unanswered
            </span>
          </div>
        </div>

        <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-12 gap-1.5 max-h-60 sm:max-h-none overflow-y-auto pr-0.5">
          {questions.map((q, index) => {
            const isAnswered = Boolean(answers[q.id]);
            const isCurrent = index === currentQuestion;

            return (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  setCurrentQuestion(index);
                  saveProgress(timeRemaining, questions, answers, index);
                }}
                className={`h-10 sm:h-9 rounded-md text-xs font-medium tabular-nums transition-colors cursor-pointer ${
                  isCurrent
                    ? 'bg-sky-700 dark:bg-sky-500 text-white dark:text-slate-950 font-semibold'
                    : isAnswered
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 hover:bg-emerald-100 dark:hover:bg-emerald-950'
                    : 'bg-slate-50 dark:bg-slate-950/60 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
                title={`Q${index + 1}: ${q.category}${isAnswered ? ' (Answered)' : ''}`}
              >
                {index + 1}
              </button>
            );
          })}
        </div>
      </section>

      {/* Category Progress */}
      <section className="mb-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
          Category Progress
        </h4>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {Object.entries(categoryProgress).map(([category, stats]) => {
            const percentage = Math.round((stats.answered / stats.total) * 100);

            return (
              <div
                key={category}
                className="p-3.5 bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-lg"
              >
                <div className="flex justify-between items-center gap-2 mb-2">
                  <span className="font-medium text-slate-800 dark:text-slate-200 text-xs truncate">
                    {category}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
                    {stats.answered}/{stats.total}
                  </span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-sky-700 dark:bg-sky-500 h-1.5 rounded-full transition-all duration-300"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Guidelines */}
      <section className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
          Exam Guidelines
        </h4>
        <ul className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm space-y-1 list-disc pl-5">
          <li>Read each question carefully before selecting an option.</li>
          <li>Manage your time evenly across all categories.</li>
          <li>There is no penalty for wrong answers—try to answer every item.</li>
          <li>You can return to and change any answer before submitting.</li>
        </ul>
      </section>
    </main>
  );
}

export default Exam;
