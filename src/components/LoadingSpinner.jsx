function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center" role="status" aria-live="polite">
        <div className="w-9 h-9 mx-auto border-2 border-slate-200 dark:border-slate-800 border-t-sky-700 dark:border-t-sky-400 rounded-full animate-spin" />
        <p className="mt-4 text-sm font-medium text-slate-700 dark:text-slate-200">{message}</p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Mock Reviewer PH</p>
      </div>
    </div>
  );
}

export default LoadingSpinner;
