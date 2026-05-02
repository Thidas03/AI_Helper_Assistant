import Link from 'next/link';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-slate-950 overflow-hidden flex items-center justify-center selection:bg-primary-500/30">
      
      {/* Background Gradients & Animated Blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-primary-500 rounded-full mix-blend-multiply filter blur-2xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-secondary-500 rounded-full mix-blend-multiply filter blur-2xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-primary-600 rounded-full mix-blend-multiply filter blur-2xl opacity-20 animate-blob animation-delay-4000"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-16 text-center animate-fade-in-up">
        {/* Header Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-primary-100 text-sm font-medium mb-8 backdrop-blur-md transition-transform hover:scale-105 cursor-default">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
          </span>
          AI-Powered Study Assistant v1.0
        </div>

        {/* Main Title */}
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-primary-100 to-white/70 mb-6 drop-shadow-sm">
          Master Any Subject <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-secondary-500">With AI Intelligence</span>
        </h1>

        {/* Subtitle */}
        <p className="mt-4 text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
          Upload your course materials, generate personalized study plans, and take intelligent quizzes tailored to your learning pace. Supercharge your academic journey today.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link 
            href="/login" 
            className="group relative px-8 py-3.5 w-full sm:w-auto rounded-full bg-white text-slate-900 font-semibold text-lg overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_-10px_rgba(255,255,255,0.7)]"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              Log In
              <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
          </Link>

          <Link 
            href="/dashboard" 
            className="group px-8 py-3.5 w-full sm:w-auto rounded-full bg-white/5 border border-white/10 text-white font-semibold text-lg backdrop-blur-md transition-all hover:bg-white/10 hover:border-white/20 hover:scale-105"
          >
            Go to Dashboard
          </Link>
        </div>

        {/* Feature Highlights Grid */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 text-left opacity-90">
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition-colors cursor-default">
            <div className="w-12 h-12 rounded-xl bg-primary-500/20 flex items-center justify-center mb-4 text-primary-500">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
            </div>
            <h3 className="text-white font-semibold text-lg mb-2">Smart Summaries</h3>
            <p className="text-slate-400 text-sm">Instantly condense long lectures and textbooks into bite-sized, readable notes.</p>
          </div>
          
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition-colors cursor-default">
            <div className="w-12 h-12 rounded-xl bg-secondary-500/20 flex items-center justify-center mb-4 text-secondary-500">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <h3 className="text-white font-semibold text-lg mb-2">AI Tutoring</h3>
            <p className="text-slate-400 text-sm">Chat with your documents and ask complex questions to gain deep conceptual understanding.</p>
          </div>

          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition-colors cursor-default">
            <div className="w-12 h-12 rounded-xl bg-primary-100/20 flex items-center justify-center mb-4 text-primary-100">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
            </div>
            <h3 className="text-white font-semibold text-lg mb-2">Dynamic Quizzes</h3>
            <p className="text-slate-400 text-sm">Test your knowledge with auto-generated quizzes based specifically on your syllabus.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
