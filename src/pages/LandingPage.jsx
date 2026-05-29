import { Link } from 'react-router-dom'
import {
  FiZap, FiDownload, FiLayout, FiStar, FiArrowRight,
  FiCheckCircle, FiUsers, FiAward, FiTrendingUp
} from 'react-icons/fi'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

const features = [
  {
    icon: FiZap,
    title: 'AI-Powered Writing',
    desc: 'Generate professional summaries and objectives with Google Gemini AI tailored to your target role.',
    color: 'from-violet-500 to-primary-500',
  },
  {
    icon: FiLayout,
    title: '3 Premium Templates',
    desc: 'Modern, Minimal, and Professional templates — switch instantly and see real-time updates.',
    color: 'from-primary-500 to-cyan-500',
  },
  {
    icon: FiDownload,
    title: 'One-Click PDF Export',
    desc: 'Export your resume as a print-ready, ATS-optimized PDF in seconds — no watermarks.',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    icon: FiStar,
    title: 'Live Preview',
    desc: 'See exactly how your resume looks as you type. No surprises when you download.',
    color: 'from-amber-500 to-orange-500',
  },
]

const stats = [
  { icon: FiUsers, value: '50K+', label: 'Resumes Created' },
  { icon: FiAward, value: '98%', label: 'Satisfaction Rate' },
  { icon: FiTrendingUp, value: '3×', label: 'More Interviews' },
  { icon: FiCheckCircle, value: 'ATS', label: 'Optimized Format' },
]

const steps = [
  { n: '01', title: 'Fill Your Details', desc: 'Enter your work history, education, skills, and projects in our intuitive form.' },
  { n: '02', title: 'AI Enhancement', desc: 'Use Gemini AI to generate a professional summary tailored to your target role.' },
  { n: '03', title: 'Choose Template', desc: 'Pick from 3 premium templates and customize the accent color to your taste.' },
  { n: '04', title: 'Download & Apply', desc: 'Export your polished PDF resume and start applying to your dream companies.' },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-dark-900">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full
            bg-gradient-to-br from-primary-100 to-accent-100
            dark:from-primary-900/20 dark:to-accent-900/20 blur-3xl opacity-70" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full
            bg-gradient-to-tr from-emerald-100 to-primary-100
            dark:from-emerald-900/20 dark:to-primary-900/20 blur-3xl opacity-50" />
        </div>

        <div className="max-w-6xl mx-auto px-6 relative">
          <div className="text-center max-w-3xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full
              bg-primary-50 dark:bg-primary-900/30 border border-primary-100 dark:border-primary-800/50
              text-primary-700 dark:text-primary-300 text-xs font-semibold mb-6 animate-fade-in">
              <FiZap className="text-primary-500" />
              Powered by OpenRouter
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white
              mb-6 leading-tight animate-slide-up">
              Build Your Perfect{' '}
              <span className="gradient-text">Resume</span>
              {' '}in Minutes
            </h1>

            <p className="text-lg md:text-xl text-gray-500 dark:text-gray-400 mb-10 leading-relaxed
              max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.1s' }}>
              Professional, ATS-optimized resumes powered by AI. Choose from premium templates,
              get AI-written content, and download as a perfect PDF — completely free.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up"
              style={{ animationDelay: '0.2s' }}>
              <Link to="/builder" className="btn-primary text-base px-8 py-4 rounded-2xl shadow-glow">
                Start Building Free
                <FiArrowRight />
              </Link>
              <Link to="/templates" className="btn-secondary text-base px-8 py-4 rounded-2xl">
                View Templates
              </Link>
            </div>

            {/* Social proof */}
            <p className="mt-6 text-xs text-gray-400 dark:text-gray-500 animate-fade-in"
              style={{ animationDelay: '0.3s' }}>
              No signup required · Free PDF export · No watermarks
            </p>
          </div>

          {/* Hero Image / Preview Card */}
          <div className="mt-16 max-w-4xl mx-auto animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl
              border border-gray-200 dark:border-dark-500
              bg-gradient-to-br from-gray-50 to-white dark:from-dark-700 dark:to-dark-800">
              {/* Mock browser bar */}
              <div className="flex items-center gap-1.5 px-4 py-3 border-b border-gray-200 dark:border-dark-500 bg-gray-100 dark:bg-dark-700">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-emerald-400" />
                <div className="flex-1 mx-4 px-3 py-1 rounded-md bg-white dark:bg-dark-600
                  text-xs text-gray-400 dark:text-gray-500 border border-gray-200 dark:border-dark-400">
                  resumeai.vercel.app/builder
                </div>
              </div>
              {/* Split preview illustration */}
              <div className="grid grid-cols-2 min-h-48">
                <div className="p-6 border-r border-gray-200 dark:border-dark-500 space-y-3">
                  <div className="h-3 rounded-full bg-gray-200 dark:bg-dark-500 w-3/4" />
                  <div className="h-3 rounded-full bg-gray-100 dark:bg-dark-600 w-1/2" />
                  <div className="h-8 rounded-xl bg-primary-100 dark:bg-primary-900/30 mt-4" />
                  <div className="h-8 rounded-xl bg-gray-100 dark:bg-dark-600" />
                  <div className="h-8 rounded-xl bg-gray-100 dark:bg-dark-600" />
                  <div className="h-3 rounded-full bg-gradient-to-r from-primary-300 to-accent-300 w-2/3 mt-2" />
                </div>
                <div className="p-6 bg-white dark:bg-dark-700 space-y-2">
                  <div className="h-4 rounded-full bg-primary-500 w-2/3 mb-3" />
                  <div className="h-2.5 rounded-full bg-gray-200 dark:bg-dark-500 w-full" />
                  <div className="h-2.5 rounded-full bg-gray-100 dark:bg-dark-600 w-5/6" />
                  <div className="h-2.5 rounded-full bg-gray-100 dark:bg-dark-600 w-4/6" />
                  <div className="h-px bg-gray-200 dark:bg-dark-500 my-2" />
                  <div className="h-2.5 rounded-full bg-primary-200 dark:bg-primary-800/40 w-1/3" />
                  <div className="h-2 rounded-full bg-gray-100 dark:bg-dark-600 w-full" />
                  <div className="h-2 rounded-full bg-gray-100 dark:bg-dark-600 w-5/6" />
                  <div className="flex gap-1 mt-2">
                    {['React', 'Node.js', 'AWS', 'Python'].map(s => (
                      <span key={s} className="px-2 py-0.5 rounded text-xs bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-14 border-y border-gray-100 dark:border-dark-600 bg-gray-50 dark:bg-dark-800/50">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="text-center">
              <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-900/30
                flex items-center justify-center mx-auto mb-3">
                <Icon className="text-primary-600 dark:text-primary-400" />
              </div>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1 font-display">
                {value}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Everything You Need to Land the Job
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
              ResumeAI combines beautiful design with AI intelligence to help you
              create resumes that get noticed by recruiters.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(({ icon: Icon, title, desc, color }) => (
              <div key={title} className="card-hover p-6 group">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${color}
                  flex items-center justify-center mb-5 shadow-lg
                  group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="text-white text-xl" />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">{title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-6 bg-gray-50 dark:bg-dark-800/30">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              From Zero to PDF in 4 Steps
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map(({ n, title, desc }) => (
              <div key={n} className="relative">
                <div className="text-5xl font-bold font-display gradient-text mb-4 opacity-60">{n}</div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">{title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <div className="card p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-accent-50
              dark:from-primary-900/20 dark:to-accent-900/20 pointer-events-none" />
            <div className="relative">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Ready to Build Your Dream Resume?
              </h2>
              <p className="text-gray-500 dark:text-gray-400 mb-8">
                Join thousands of job seekers who've landed their dream jobs with ResumeAI.
              </p>
              <Link to="/builder" className="btn-primary text-base px-10 py-4 rounded-2xl shadow-glow-lg">
                Start for Free
                <FiArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
