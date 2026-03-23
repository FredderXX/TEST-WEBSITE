import { motion } from 'motion/react';
import { 
  ArrowRight, 
  CheckCircle2, 
  Globe, 
  Layout, 
  Menu, 
  MessageSquare, 
  Shield, 
  Star, 
  X, 
  Zap 
} from 'lucide-react';
import { useState } from 'react';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-900">TEST WEBSITE</span>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">TEST WEBSITE</a>
              <a href="#testimonials" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">TEST WEBSITE</a>
              <a href="#pricing" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">TEST WEBSITE</a>
              <button className="bg-slate-900 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-slate-800 transition-colors">
                TEST WEBSITE
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-slate-600 hover:text-slate-900"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-4 space-y-1">
            <a href="#features" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-50">TEST WEBSITE</a>
            <a href="#testimonials" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-50">TEST WEBSITE</a>
            <a href="#pricing" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-50">TEST WEBSITE</a>
            <button className="w-full mt-2 bg-slate-900 text-white px-4 py-2 rounded-md text-base font-medium hover:bg-slate-800 transition-colors">
              TEST WEBSITE
            </button>
          </div>
        )}
      </nav>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative pt-20 pb-32 overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-50 via-white to-white"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div 
              initial="initial"
              animate="animate"
              variants={staggerContainer}
              className="max-w-3xl mx-auto space-y-8"
            >
              <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-sm font-medium border border-indigo-100">
                <SparklesIcon className="w-4 h-4" />
                <span>TEST WEBSITE</span>
              </motion.div>
              
              <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 leading-tight">
                TEST WEBSITE <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">TEST WEBSITE</span>
              </motion.h1>
              
              <motion.p variants={fadeIn} className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
                TEST WEBSITE
              </motion.p>
              
              <motion.div variants={fadeIn} className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <button className="w-full sm:w-auto px-8 py-4 bg-slate-900 text-white rounded-full font-medium hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/20 flex items-center justify-center gap-2 group">
                  TEST WEBSITE
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-full font-medium hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                  TEST WEBSITE
                </button>
              </motion.div>
            </motion.div>

            {/* Dashboard Preview Image */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-20 relative max-w-5xl mx-auto"
            >
              <div className="rounded-2xl border border-slate-200/50 bg-white/50 backdrop-blur-sm p-2 shadow-2xl shadow-indigo-900/5">
                <img 
                  src="https://images.unsplash.com/photo-1618761714954-0b8cd0026356?q=80&w=2070&auto=format&fit=crop" 
                  alt="TEST WEBSITE" 
                  className="rounded-xl border border-slate-100 shadow-sm object-cover h-[400px] md:h-[600px] w-full"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">TEST WEBSITE</h2>
              <p className="text-lg text-slate-600">TEST WEBSITE</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <FeatureCard 
                icon={<Zap className="w-6 h-6 text-amber-500" />}
                title="TEST WEBSITE"
                description="TEST WEBSITE"
              />
              <FeatureCard 
                icon={<Shield className="w-6 h-6 text-emerald-500" />}
                title="TEST WEBSITE"
                description="TEST WEBSITE"
              />
              <FeatureCard 
                icon={<Layout className="w-6 h-6 text-indigo-500" />}
                title="TEST WEBSITE"
                description="TEST WEBSITE"
              />
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">TEST WEBSITE</h2>
              <p className="text-lg text-slate-600">TEST WEBSITE</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <TestimonialCard 
                quote="TEST WEBSITE"
                author="TEST WEBSITE"
                role="TEST WEBSITE"
                avatar="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face"
              />
              <TestimonialCard 
                quote="TEST WEBSITE"
                author="TEST WEBSITE"
                role="TEST WEBSITE"
                avatar="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
              />
              <TestimonialCard 
                quote="TEST WEBSITE"
                author="TEST WEBSITE"
                role="TEST WEBSITE"
                avatar="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
              />
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">TEST WEBSITE</h2>
              <p className="text-lg text-slate-600">TEST WEBSITE</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <PricingCard 
                title="TEST WEBSITE"
                price="TEST WEBSITE"
                description="TEST WEBSITE"
                features={['TEST WEBSITE', 'TEST WEBSITE', 'TEST WEBSITE', 'TEST WEBSITE']}
              />
              <PricingCard 
                title="TEST WEBSITE"
                price="TEST WEBSITE"
                description="TEST WEBSITE"
                features={['TEST WEBSITE', 'TEST WEBSITE', 'TEST WEBSITE', 'TEST WEBSITE', 'TEST WEBSITE']}
                isPopular
              />
              <PricingCard 
                title="TEST WEBSITE"
                price="TEST WEBSITE"
                description="TEST WEBSITE"
                features={['TEST WEBSITE', 'TEST WEBSITE', 'TEST WEBSITE', 'TEST WEBSITE', 'TEST WEBSITE']}
              />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-indigo-600">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">TEST WEBSITE</h2>
            <p className="text-indigo-100 text-lg mb-8 max-w-2xl mx-auto">
              TEST WEBSITE
            </p>
            <button className="px-8 py-4 bg-white text-indigo-600 rounded-full font-bold hover:bg-indigo-50 transition-colors shadow-lg shadow-indigo-900/20">
              TEST WEBSITE
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-6 h-6 bg-indigo-500 rounded flex items-center justify-center">
                  <Globe className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold text-lg tracking-tight text-white">TEST WEBSITE</span>
              </div>
              <p className="text-sm">TEST WEBSITE</p>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">TEST WEBSITE</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">TEST WEBSITE</a></li>
                <li><a href="#" className="hover:text-white transition-colors">TEST WEBSITE</a></li>
                <li><a href="#" className="hover:text-white transition-colors">TEST WEBSITE</a></li>
                <li><a href="#" className="hover:text-white transition-colors">TEST WEBSITE</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">TEST WEBSITE</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">TEST WEBSITE</a></li>
                <li><a href="#" className="hover:text-white transition-colors">TEST WEBSITE</a></li>
                <li><a href="#" className="hover:text-white transition-colors">TEST WEBSITE</a></li>
                <li><a href="#" className="hover:text-white transition-colors">TEST WEBSITE</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">TEST WEBSITE</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">TEST WEBSITE</a></li>
                <li><a href="#" className="hover:text-white transition-colors">TEST WEBSITE</a></li>
                <li><a href="#" className="hover:text-white transition-colors">TEST WEBSITE</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm">TEST WEBSITE</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors"><MessageSquare className="w-5 h-5" /></a>
              <a href="#" className="hover:text-white transition-colors"><Globe className="w-5 h-5" /></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Helper Components

function SparklesIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
      <path d="M5 3v4" />
      <path d="M19 17v4" />
      <path d="M3 5h4" />
      <path d="M17 19h4" />
    </svg>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-lg hover:shadow-slate-200/50 transition-all group">
      <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-sm">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-600 leading-relaxed">{description}</p>
    </div>
  );
}

function TestimonialCard({ quote, author, role, avatar }: { quote: string, author: string, role: string, avatar: string }) {
  return (
    <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col h-full">
      <div className="flex gap-1 mb-6">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
        ))}
      </div>
      <p className="text-slate-700 text-lg mb-8 flex-grow">"{quote}"</p>
      <div className="flex items-center gap-4 mt-auto">
        <img src={avatar} alt={author} className="w-12 h-12 rounded-full object-cover border border-slate-200" referrerPolicy="no-referrer" />
        <div>
          <div className="font-semibold text-slate-900">{author}</div>
          <div className="text-sm text-slate-500">{role}</div>
        </div>
      </div>
    </div>
  );
}

function PricingCard({ title, price, description, features, isPopular }: { title: string, price: string, description: string, features: string[], isPopular?: boolean }) {
  return (
    <div className={`p-8 rounded-3xl flex flex-col h-full relative ${isPopular ? 'bg-slate-900 text-white shadow-xl shadow-slate-900/20 scale-105 z-10' : 'bg-white text-slate-900 border border-slate-200'}`}>
      {isPopular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-500 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
          TEST WEBSITE
        </div>
      )}
      <div className="mb-8">
        <h3 className={`text-xl font-semibold mb-2 ${isPopular ? 'text-white' : 'text-slate-900'}`}>{title}</h3>
        <p className={`text-sm mb-6 ${isPopular ? 'text-slate-300' : 'text-slate-500'}`}>{description}</p>
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-bold">{price}</span>
          {price !== 'TEST WEBSITE' && <span className={isPopular ? 'text-slate-400' : 'text-slate-500'}>TEST WEBSITE</span>}
        </div>
      </div>
      <ul className="space-y-4 mb-8 flex-grow">
        {features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3">
            <CheckCircle2 className={`w-5 h-5 shrink-0 ${isPopular ? 'text-indigo-400' : 'text-indigo-600'}`} />
            <span className={`text-sm ${isPopular ? 'text-slate-200' : 'text-slate-600'}`}>{feature}</span>
          </li>
        ))}
      </ul>
      <button className={`w-full py-3 rounded-xl font-medium transition-colors mt-auto ${
        isPopular 
          ? 'bg-indigo-500 text-white hover:bg-indigo-600' 
          : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
      }`}>
        TEST WEBSITE
      </button>
    </div>
  );
}
