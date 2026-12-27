import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import ResultCard from '../components/ResultCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { usePageSEO } from '../hooks/usePageSEO';

function Results() {
  const navigate = useNavigate();
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);

  usePageSEO({
    title: 'Exam Results — Mock Reviewer PH',
    description:
      'Review your Philippine Civil Service Exam mock test score, category performance breakdown, and detailed question explanations.',
    canonicalPath: '/results',
    robots: 'noindex, follow'
  });

  useEffect(() => {
    const savedResult = localStorage.getItem('lastExamResult');
    if (savedResult) {
      setResult(JSON.parse(savedResult));
    }
    setIsLoading(false);
  }, []);

  const handleRetakeExam = () => {
    if (result) {
      navigate(`/exam/${result.examType}`);
    }
  };

  const handleDownloadJSON = () => {
    const dataStr = JSON.stringify(result, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    const exportFileDefaultName = `civil-service-exam-results-${new Date().toISOString().split('T')[0]}.json`;

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const handleDownloadPDF = async () => {
    if (!result) return;

    setIsGeneratingPDF(true);

    try {
      const { jsPDF } = await import('jspdf');

      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const PRIMARY_COLOR = [3, 105, 161]; // Sky-700
      const LIGHT_BG_COLOR = [248, 250, 252]; // Slate-50
      const TEXT_COLOR = [15, 23, 42]; // Slate-900
      const MUTED_COLOR = [100, 116, 139]; // Slate-500

      const resetText = () => {
        doc.setTextColor(...TEXT_COLOR);
        doc.setFont('helvetica', 'normal');
      };

      // Header
      doc.setFillColor(...PRIMARY_COLOR);
      doc.rect(0, 0, 210, 40, 'F');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(22);
      doc.setTextColor(255, 255, 255);
      doc.text('Civil Service Mock Exam Results', 105, 20, { align: 'center' });

      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.text('Unofficial Result - Mock Reviewer PH (CSE)', 105, 30, { align: 'center' });

      // Info Grid
      let yPos = 60;

      doc.setFontSize(14);
      doc.setTextColor(...PRIMARY_COLOR);
      doc.setFont('helvetica', 'bold');
      doc.text('Exam Details', 20, 55);

      doc.setFontSize(11);
      doc.setTextColor(...MUTED_COLOR);
      doc.setFont('helvetica', 'normal');

      const drawRow = (label, value, x, y) => {
        doc.setFont('helvetica', 'bold');
        doc.text(label, x, y);
        doc.setFont('helvetica', 'normal');
        doc.text(value, x + 35, y);
      };

      resetText();
      const examLabel =
        result.examType === 'professional'
          ? 'Professional Level'
          : result.examType === 'subprofessional'
          ? 'Sub-Professional Level'
          : 'Quick Practice';
      drawRow('Exam Type:', examLabel, 20, yPos);
      drawRow('Date:', new Date(result.date).toLocaleDateString(), 20, yPos + 8);
      drawRow('Language:', result.language === 'english' ? 'English' : 'English/Filipino', 20, yPos + 16);

      // Right Column: Score Snapshot
      doc.setFontSize(14);
      doc.setTextColor(...PRIMARY_COLOR);
      doc.setFont('helvetica', 'bold');
      doc.text('Score Overview', 110, 55);

      resetText();
      const percentageVal = Math.round((result.score / result.totalQuestions) * 100);
      const isPassing = percentageVal >= 80;

      doc.setFillColor(...LIGHT_BG_COLOR);
      doc.roundedRect(110, 58, 80, 25, 3, 3, 'F');

      doc.setFontSize(10);
      doc.setTextColor(...MUTED_COLOR);
      doc.text('FINAL SCORE', 115, 66);

      doc.setFontSize(20);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...(isPassing ? [5, 150, 105] : PRIMARY_COLOR));
      doc.text(`${result.score}/${result.totalQuestions}`, 115, 76);

      doc.setFontSize(14);
      doc.text(`${percentageVal}%`, 185, 76, { align: 'right' });

      yPos = 95;
      resetText();
      doc.setFontSize(10);
      drawRow('Time Taken:', result.timeTaken, 110, yPos - 6);
      drawRow('Answered:', `${result.answersCount || 0}/${result.totalQuestions}`, 110, yPos + 2);

      doc.setDrawColor(226, 232, 240);
      doc.line(20, 105, 190, 105);

      // Category Performance
      yPos = 120;
      doc.setFontSize(14);
      doc.setTextColor(...PRIMARY_COLOR);
      doc.setFont('helvetica', 'bold');
      doc.text('Category Performance', 20, yPos);
      yPos += 10;

      doc.setFontSize(11);

      if (result.categoryScores) {
        Object.entries(result.categoryScores).forEach(([category, scores], index) => {
          if (yPos > 260) {
            doc.addPage();
            yPos = 20;
          }

          if (index % 2 === 0) {
            doc.setFillColor(...LIGHT_BG_COLOR);
            doc.rect(20, yPos - 6, 170, 10, 'F');
          }

          resetText();
          doc.text(category, 25, yPos);

          doc.setFont('helvetica', 'bold');
          const scoreText = `${scores.correct}/${scores.total}`;
          const percText = `(${scores.percentage}%)`;

          doc.text(scoreText, 160, yPos, { align: 'right' });

          doc.setTextColor(...PRIMARY_COLOR);
          doc.text(percText, 185, yPos, { align: 'right' });

          yPos += 10;
        });
      }

      // Summary Box
      yPos += 5;
      if (yPos > 240) {
        doc.addPage();
        yPos = 20;
      }

      doc.setFillColor(...LIGHT_BG_COLOR);
      doc.setDrawColor(...PRIMARY_COLOR);
      doc.roundedRect(20, yPos, 170, 35, 3, 3, 'FD');

      doc.setFontSize(12);
      doc.setTextColor(...PRIMARY_COLOR);
      doc.setFont('helvetica', 'bold');
      doc.text('Performance Verdict', 28, yPos + 10);

      doc.setFontSize(11);
      doc.setTextColor(...TEXT_COLOR);
      doc.setFont('helvetica', 'normal');

      let summaryText = '';
      if (percentageVal >= 80) {
        summaryText = "Excellent! You're well-prepared for the actual Civil Service Exam.";
      } else if (percentageVal >= 60) {
        summaryText = 'Good effort! Review the areas where you struggled to improve your score.';
      } else {
        summaryText = 'Needs improvement. Focus on studying key concepts and practice more.';
      }

      const splitText = doc.splitTextToSize(summaryText, 155);
      doc.text(splitText, 28, yPos + 20);

      // Footer
      const pageHeight = doc.internal.pageSize.height;
      doc.setDrawColor(200, 200, 200);
      doc.line(20, pageHeight - 20, 190, pageHeight - 20);

      doc.setFontSize(9);
      doc.setTextColor(150, 150, 150);
      doc.text(
        `Generated on ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}`,
        105,
        pageHeight - 12,
        { align: 'center' }
      );

      const fileName = `csc-exam-results-${result.examType}-${new Date().toISOString().split('T')[0]}.pdf`;
      doc.save(fileName);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  if (isLoading) {
    return <LoadingSpinner message="Loading results..." />;
  }

  if (!result) {
    return (
      <main className="max-w-md mx-auto px-4 py-16 text-center">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Results
          </p>
          <h1 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
            No Results Yet
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
            You haven&apos;t completed a mock exam yet. Choose an exam level to begin.
          </p>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="px-5 py-2.5 bg-sky-700 hover:bg-sky-800 dark:bg-sky-600 dark:hover:bg-sky-500 text-white rounded-lg text-sm font-medium transition-colors cursor-pointer"
          >
            Take an Exam
          </button>
        </div>
      </main>
    );
  }

  const strengths = Object.entries(result.categoryScores || {}).filter(
    ([, scores]) => scores.percentage >= 80
  );
  const weakAreas = Object.entries(result.categoryScores || {}).filter(
    ([, scores]) => scores.percentage < 60
  );

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </button>
          <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
            /
          </span>
          <h1 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
            Exam Results
          </h1>
        </div>

        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 w-full md:w-auto">
          <button
            type="button"
            onClick={handleDownloadPDF}
            disabled={isGeneratingPDF}
            className="min-h-[40px] px-3.5 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-lg text-xs sm:text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {isGeneratingPDF ? 'Generating PDF...' : 'Download PDF'}
          </button>
          <button
            type="button"
            onClick={handleDownloadJSON}
            className="min-h-[40px] px-3.5 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-lg text-xs sm:text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Export JSON
          </button>
          <button
            type="button"
            onClick={() => {
              const shareText = `I scored ${result.score}/${result.totalQuestions} (${Math.round((result.score / result.totalQuestions) * 100)}%) on the CSC ${result.examType === 'professional' ? 'Professional' : result.examType === 'subprofessional' ? 'Sub-Professional' : 'Practice'} Exam!`;
              if (navigator.share) {
                navigator.share({
                  title: 'My CSC Exam Results',
                  text: shareText,
                  url: window.location.href
                });
              } else {
                navigator.clipboard.writeText(shareText);
                alert('Results copied to clipboard!');
              }
            }}
            className="min-h-[40px] px-3.5 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-lg text-xs sm:text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Share
          </button>
          <button
            type="button"
            onClick={handleRetakeExam}
            className="min-h-[40px] px-4 py-2 bg-sky-700 hover:bg-sky-800 dark:bg-sky-600 dark:hover:bg-sky-500 text-white rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer"
          >
            Retake Exam
          </button>
        </div>
      </div>

      {/* Main Result Card */}
      <div className="mb-8">
        <ResultCard result={result} />
      </div>

      {/* Study Recommendations */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 mb-8">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-5">
          Study Recommendations
        </h3>

        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
            <h4 className="text-sm font-semibold text-emerald-700 dark:text-emerald-400 mb-2">
              Strengths
            </h4>
            {strengths.length > 0 ? (
              <div className="space-y-1.5">
                {strengths.map(([category, scores]) => (
                  <div key={category} className="flex items-center justify-between text-sm">
                    <span className="text-slate-700 dark:text-slate-300">{category}</span>
                    <span className="font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                      {scores.percentage}%
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Keep practicing to build 80%+ mastery across categories.
              </p>
            )}
          </div>

          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
            <h4 className="text-sm font-semibold text-amber-700 dark:text-amber-400 mb-2">
              Areas to Improve
            </h4>
            {weakAreas.length > 0 ? (
              <div className="space-y-1.5">
                {weakAreas.map(([category, scores]) => (
                  <div key={category} className="flex items-center justify-between text-sm">
                    <span className="text-slate-700 dark:text-slate-300">{category}</span>
                    <span className="font-semibold text-red-700 dark:text-red-400 tabular-nums">
                      {scores.percentage}%
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-600 dark:text-slate-400">
                No categories below 60%. Focus on consistency and pacing.
              </p>
            )}
          </div>

          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
              Next Steps
            </h4>
            <ul className="text-sm text-slate-600 dark:text-slate-300 space-y-1 list-disc pl-4">
              <li>Review explanations for missed questions</li>
              <li>Drill lower-scoring categories first</li>
              <li>Practice under strict time limits</li>
            </ul>
          </div>
        </div>

        {/* Study Plan */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
            Suggested 6-Week Review Plan
          </h4>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800">
              <p className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
                Weeks 1–2: Foundations
              </p>
              <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1 list-disc pl-4">
                <li>Review basic grammar and math rules</li>
                <li>Target weaker categories</li>
                <li>Answer daily short practice sets</li>
              </ul>
            </div>
            <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800">
              <p className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
                Weeks 3–4: Pacing
              </p>
              <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1 list-disc pl-4">
                <li>Take timed category drills</li>
                <li>Study recurring question patterns</li>
                <li>Prioritize accuracy under time pressure</li>
              </ul>
            </div>
            <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800">
              <p className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
                Weeks 5–6: Full Simulation
              </p>
              <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1 list-disc pl-4">
                <li>Complete full-length mock exams</li>
                <li>Review all explanations carefully</li>
                <li>Rest and do light review before exam day</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Actions */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <button
          type="button"
          onClick={handleRetakeExam}
          className="px-6 py-2.5 bg-sky-700 hover:bg-sky-800 dark:bg-sky-600 dark:hover:bg-sky-500 text-white rounded-lg text-sm font-medium transition-colors cursor-pointer"
        >
          Retake Exam
        </button>
        <button
          type="button"
          onClick={() => navigate('/')}
          className="px-6 py-2.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-lg text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          Back to Home
        </button>
        <button
          type="button"
          onClick={handleDownloadPDF}
          disabled={isGeneratingPDF}
          className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-900 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          {isGeneratingPDF ? 'Generating PDF...' : 'Download PDF Report'}
        </button>
      </div>
    </main>
  );
}

export default Results;
