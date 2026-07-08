import ChatWidget from "@/components/ChatWidget"

function App() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center relative overflow-hidden font-sans">
      {/* Background decoration */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-purple-200/30 dark:bg-purple-900/20 blur-[120px] mix-blend-multiply dark:mix-blend-screen"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-200/30 dark:bg-indigo-900/20 blur-[120px] mix-blend-multiply dark:mix-blend-screen"></div>
      <div className="absolute top-[40%] left-[40%] w-[30%] h-[30%] rounded-full bg-pink-200/30 dark:bg-pink-900/20 blur-[100px] mix-blend-multiply dark:mix-blend-screen"></div>

      <div className="z-10 text-center space-y-4 p-8">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-6xl">
          Next-Gen <span className="text-indigo-600">Customer Support</span>
        </h1>
        <p className="max-w-xl mx-auto text-lg text-slate-600 dark:text-slate-300">
          Embed this beautiful, modern chatbot widget into your SaaS platform.
          Built with React, Tailwind CSS, and Framer Motion.
        </p>
        <div className="flex justify-center gap-4 pt-4">
          <button className="px-6 py-3 rounded-full bg-slate-900 text-white font-medium hover:bg-slate-800 transition-colors shadow-lg">
            Get Started
          </button>
          <button className="px-6 py-3 rounded-full bg-white text-slate-900 font-medium border border-slate-200 hover:bg-slate-50 transition-colors shadow-sm">
            View Documentation
          </button>
        </div>
      </div>

      <ChatWidget />
    </div>
  )
}

export default App
