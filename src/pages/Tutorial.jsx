import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import ArtPlayer from '../components/ArtPlayer';
import { usePageSEO } from '../hooks/usePageSEO';

const VIDEO_LIST = [
  {
    id: 'professional',
    title: 'Professional Level Exam Walkthrough',
    description:
      'A quick look at how the Mock Reviewer PH CSC Professional Level mock exam works—covering its interface, categories, and key features across all 8 major subjects including Numerical Ability, Analytical Ability, and Verbal Ability.',
    duration: '00:24',
    thumbnail: '/tutorials/pro-thumbnail.png',
    date: '2026-12-27',
    url: '/tutorials/pro.mp4',
    level: 'Professional Level',
    examLink: '/exam/professional',
    features: [
      '170 questions in 3.5 hours',
      'College graduate level',
      '8 major categories',
      'Detailed answer explanations'
    ]
  },
  {
    id: 'subprofessional',
    title: 'Sub-Professional Level Exam Walkthrough',
    description:
      'A quick look at how the Mock Reviewer PH CSC Sub-Professional Level mock exam works—covering its interface, categories, and key features across all 8 major subjects including Numerical Ability, Clerical Ability, and Verbal Ability.',
    duration: '00:25',
    thumbnail: '/tutorials/subpro-thumbnail.png',
    date: '2026-12-27',
    url: '/tutorials/subpro.mp4',
    level: 'Sub-Professional Level',
    examLink: '/exam/subprofessional',
    features: [
      '165 questions in 2.5 hours',
      'Non-college graduate level',
      '8 major categories',
      'Time management strategies'
    ]
  },
  {
    id: 'practice',
    title: 'Quick Practice Test Strategy',
    description:
      'Learn how to effectively use the quick practice test mode to sharpen test-taking strategies, question analysis, and pacing.',
    duration: '00:25',
    thumbnail: '/tutorials/practice-thumbnail.png',
    date: '2026-12-27',
    url: '/tutorials/practice.mp4',
    level: 'Practice Test',
    examLink: '/exam/practice',
    features: [
      '60 mixed questions in 30 minutes',
      'Mixed difficulty levels',
      'Post-exam explanations',
      'Category performance breakdown'
    ]
  }
];

function Tutorial() {
  const [selectedVideo, setSelectedVideo] = useState(VIDEO_LIST[0]);

  usePageSEO({
    title: 'Civil Service Exam Video Tutorials — Mock Reviewer PH',
    description:
      'Watch walkthrough video tutorials for the CSE Professional, Sub-Professional, and Quick Practice mock exam modes on Mock Reviewer PH.',
    keywords:
      'Civil Service Exam tutorial, CSE mock exam walkthrough, how to use Mock Reviewer PH, CSC exam preparation guide',
    canonicalPath: '/tutorial'
  });

  const handleVideoSelect = (video) => {
    setSelectedVideo(video);
    if (window.innerWidth < 768) {
      document.getElementById('video-player')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      {/* Header */}
      <div className="pb-6 mb-6 border-b border-slate-200 dark:border-slate-800">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors mb-4"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>

        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white mb-1">
          Civil Service Exam Video Tutorials
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
          Short walkthroughs showing how to navigate each mock exam mode.
        </p>
      </div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left Column - Video Player */}
        <div className="lg:w-2/3">
          <div
            id="video-player"
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden"
          >
            <div className="aspect-video bg-slate-950">
              <ArtPlayer
                option={{
                  url: selectedVideo.url,
                  poster: selectedVideo.thumbnail,
                  title: selectedVideo.title
                }}
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '0'
                }}
              />
            </div>

            <div className="p-4 sm:p-6">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-2">
                <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium">
                  {selectedVideo.level}
                </span>
                <span className="tabular-nums">{selectedVideo.duration}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedVideo.date}</span>
              </div>

              <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
                {selectedVideo.title}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                {selectedVideo.description}
              </p>

              <div className="grid sm:grid-cols-2 gap-6 pt-5 border-t border-slate-200 dark:border-slate-800">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
                    Key Features
                  </h3>
                  <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
                    {selectedVideo.features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col justify-between">
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                      Ready to Practice?
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                      Try this exam mode directly with timed questions and explanations.
                    </p>
                  </div>
                  <Link
                    to={selectedVideo.examLink}
                    className="inline-flex items-center justify-center w-full sm:w-fit px-4 py-2.5 bg-sky-700 hover:bg-sky-800 dark:bg-sky-600 dark:hover:bg-sky-500 text-white rounded-lg text-sm font-medium transition-colors"
                  >
                    Start{' '}
                    {selectedVideo.id === 'practice'
                      ? 'Practice Test'
                      : `${selectedVideo.id.charAt(0).toUpperCase() + selectedVideo.id.slice(1)} Exam`}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Playlist */}
        <aside className="lg:w-1/3">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 lg:sticky lg:top-20">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
              Playlist ({VIDEO_LIST.length})
            </h3>

            <div className="space-y-2.5">
              {VIDEO_LIST.map((video) => {
                const isSelected = selectedVideo.id === video.id;
                return (
                  <button
                    key={video.id}
                    type="button"
                    onClick={() => handleVideoSelect(video)}
                    className={`w-full text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-sky-700 bg-sky-50/70 dark:border-sky-500 dark:bg-sky-950/40'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    <p className="text-sm font-semibold text-slate-900 dark:text-white mb-1">
                      {video.title}
                    </p>
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                      <span>{video.level}</span>
                      <span className="tabular-nums">{video.duration}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Total Tutorials</span>
                <span className="font-medium text-slate-900 dark:text-white tabular-nums">
                  {VIDEO_LIST.length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Last Updated</span>
                <span className="font-medium text-slate-900 dark:text-white">December 2026</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}

export default Tutorial;
