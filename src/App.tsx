declare global {
  interface Window {
    dataLayer: any[];
  }
}
import React, { useState, useEffect, useRef, ReactNode } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import {
  BookOpen,
  Users,
  Award,
  Clock,
  CheckCircle2,
  MessageSquare,
  Send,
  Star,
  Menu,
  X,
  ArrowRight,
  Instagram,
  Facebook,
  ShieldCheck,
  Heart,
  Globe
} from 'lucide-react';

// --- Types ---
interface Testimonial {
  name: string;
  role: string;
  content: string;
  rating: number;
}

interface Service {
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface NavLink {
  name: string;
  href: string;
}

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

// --- Components ---

const StatCounter = ({ value, label, suffix = "" }: { value: number; label: string; suffix?: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [currentValue, setCurrentValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const startTime = performance.now();

      const update = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const nextValue = Math.floor(progress * end);
        setCurrentValue(nextValue);
        if (progress < 1) requestAnimationFrame(update);
      };
      requestAnimationFrame(update);
    }
  }, [isInView, value]);

  return (
    <div ref={ref} className="text-center p-4">
      <div className="text-3xl md:text-4xl font-extrabold text-white mb-1">
        {currentValue.toLocaleString()}{suffix}
      </div>
      <div className="text-xs md:text-sm text-[#ad9360] font-medium uppercase tracking-wider">{label}</div>
    </div>
  );
};

export default function App() {
  const trackWhatsAppClick = () => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'Click to Chat' });
  };

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonialImages = [
    '/image1.jpeg',
    '/image2.jpeg',
    '/image3.jpeg',
    '/image4.jpeg',
    '/image5.jpeg'
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonialImages.length);
    }, 10000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(timer);
    };
  }, []);

  const navLinks: NavLink[] = [
    { name: 'من نحن', href: '#who-we-are' },
    { name: 'خدماتنا', href: '#services' },
    { name: 'لماذا الماس', href: '#why-us' },
    { name: 'الباقات', href: '#pricing' },
    { name: 'العروض', href: '#offers' },
    { name: 'تواصل معنا', href: '#contact' },
  ];

  const testimonials: Testimonial[] = [
    {
      name: 'أحمد القحطاني',
      role: 'ولي أمر',
      content: 'أطفالي أصبحوا يحبون حصص القرآن جداً. المعلم أسلوبه رائع ومحبب للنفس والنتائج مذهلة في مخارج الحروف.',
      rating: 5,
    },
    {
      name: 'سارة التويجري',
      role: 'طالبة تجويد',
      content: 'المرونة في المواعيد هي ما جعلني أستمر. تمكنت من ختم القرآن مع معلمة متميزة جزاهم الله خيراً.',
      rating: 5,
    },
    {
      name: 'خالد عبد الله',
      role: 'طالب إجازة',
      content: 'مؤسسة احترافية بكل معنى الكلمة. المعلمون على درجة عالية من الإتقان والإجازات موثقة بالسند المتصل.',
      rating: 5,
    },
  ];

  const services: Service[] = [
    {
      title: 'تحفيظ القرآن الكريم',
      description: 'حفظ منظم مع تصحيح النطق ومخارج الحروف بدقة عالية.',
      icon: <CheckCircle2 className="w-8 h-8" />,
    },
    {
      title: 'تحسين التلاوة',
      description: 'جلسات مراجعة وتصحيح أخطاء دقيقة لإتقان القراءة.',
      icon: <CheckCircle2 className="w-8 h-8" />,
    },
    {
      title: 'تعليم التجويد',
      description: 'إتقان الأحكام نظرياً وعملياً بسهولة مع أفضل المعلمين.',
      icon: <CheckCircle2 className="w-8 h-8" />,
    },
    {
      title: 'القاعدة النورانية',
      description: 'تأسيس قوي من البداية للأطفال والكبار بأسلوب نور البيان.',
      icon: <CheckCircle2 className="w-8 h-8" />,
    },
    {
      title: 'الإجازات بالسند',
      description: 'لمن يرغب في التخصص والإتقان الكامل بالسند المتصل إلى النبي ﷺ.',
      icon: <CheckCircle2 className="w-8 h-8" />,
    },
    {
      title: 'قسم خاص للنساء',
      description: 'مدرسات متخصصات بخبرة عالية لتعليم النساء والأطفال بخصوصية تامة.',
      icon: <CheckCircle2 className="w-8 h-8" />,
    },
  ];

  return (
    <div dir="rtl" className="min-h-screen bg-[#021026] text-[#d5ccb1] font-['Tajawal',sans-serif] selection:bg-[#ad9360] selection:text-[#021026] overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;500;700;800;900&display=swap');
        
        :root {
          --primary: #021026;
          --secondary: #1a2e62;
          --accent: #ad9360;
          --text-main: #d5ccb1;
          --text-muted: #a2aab5;
        }

        html {
          scroll-behavior: smooth;
        }

        .glass-nav {
          background: rgba(4, 36, 49, 0.8);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(173, 147, 96, 0.3);
        }

        .bg-mesh {
          background-image: 
            radial-gradient(circle at 0% 0%, rgba(26, 46, 98, 0.4) 0%, transparent 50%),
            radial-gradient(circle at 100% 100%, rgba(173, 147, 96, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 50% 50%, rgba(2, 16, 38, 1) 0%, rgba(2, 16, 38, 1) 100%);
        }

        .diamond-glow {
          box-shadow: 0 0 30px rgba(173, 147, 96, 0.2);
        }
        
        .animated-blob {
          filter: blur(100px);
          opacity: 0.3;
          animation: float 20s infinite alternate;
        }

        @keyframes float {
          0% { transform: translate(0, 0); }
          100% { transform: translate(100px, 50px); }
        }

        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      {/* Decorative Elements */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-5%] w-96 h-96 rounded-full bg-[#1a2e62] animated-blob" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[#ad9360] animated-blob" style={{ animationDelay: '-5s' }} />
      </div>

      {/* Fixed WhatsApp Button */}
      <a
        id="whatsapp-floating-btn"
        onClick={trackWhatsAppClick}
        id="whatsapp-chat-link" onClick={trackWhatsAppClick} href="https://wa.me/966565814697"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-200 bg-[#25D366] text-white p-4 rounded-full shadow-[0_10px_30px_rgba(37,211,102,0.4)] hover:scale-110 active:scale-95 transition-all animate-bounce"
      >
        <MessageSquare size={32} fill="currentColor" />
      </a>

      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-100 transition-all duration-300 ${scrolled ? 'glass-nav h-16 shadow-2xl' : 'h-24'}`}>
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 md:w-15 md:h-15 bg-white rounded-xl flex items-center justify-center text-[#021026] text-xl md:text-2xl shadow-[0_0_20px_rgba(173,147,96,0.5)]">
              <img src="/logo.png" alt="Logo" className="w-full h-full object-contain rounded-xl" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl md:text-2xl font-black text-white leading-none tracking-tight">مؤسسة الماس</span>
              <span className="text-[10px] md:text-xs text-[#ad9360] font-bold uppercase tracking-[0.2em]">لعلوم القرآن الكريم</span>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-bold hover:text-[#ad9360] transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#ad9360] transition-all group-hover:w-full" />
              </a>
            ))}
            <a
              id="whatsapp-chat-link" onClick={trackWhatsAppClick} href="https://wa.me/966565814697"
              target="_blank"
              rel="noreferrer"
              className="bg-[#ad9360] text-[#021026] px-6 py-2.5 rounded-full text-sm font-black shadow-lg hover:scale-105 active:scale-95 transition-all"
            >
              احجز حصتين مجانيتين
            </a>
          </div>

          <button
            className="lg:hidden text-white p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="absolute top-full left-0 w-full bg-[#042431]/95 backdrop-blur-xl border-b border-[#ad9360]/20 lg:hidden overflow-hidden shadow-2xl"
            >
              <div className="flex flex-col p-6 gap-2">
                {navLinks.map((link, idx) => (
                  <motion.a
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-sm font-bold text-white/90 hover:text-[#ad9360] transition-colors py-3 border-b border-[#ad9360]/10 last:border-0 flex items-center justify-between group"
                  >
                    <span>{link.name}</span>
                    <ArrowRight size={14} className="rotate-180 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0 text-[#ad9360]" />
                  </motion.a>
                ))}
                <a
                  id="whatsapp-chat-link" onClick={trackWhatsAppClick} href="https://wa.me/966565814697"
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setIsMenuOpen(false)}
                  className="w-full text-center bg-[#ad9360] text-[#021026] px-8 py-4 rounded-xl text-lg font-black shadow-2xl mt-2 active:scale-95 transition-all"
                >
                  ابدأ تجربتك المجانية
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden z-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-8 text-center lg:text-right"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#ad9360]/10 border border-[#ad9360]/30 text-[#ad9360] text-[10px] sm:text-xs md:text-sm font-bold mb-4 whitespace-nowrap overflow-hidden">
              <span className="w-2 h-2 bg-[#ad9360] rounded-full animate-pulse shrink-0" />
              مؤسسة مرخصة رسمياً في المملكة العربية السعودية 🇸🇦
            </div>

            <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.3] tracking-tighter">
              خيرُكم من تعلَّم <br />
              <span className="text-[#ad9360] relative">
                القرآن وعلَّمه
                <svg className="absolute -bottom-2 left-0 w-full h-3 text-[#ad9360]/30" viewBox="0 0 200 20" fill="none" preserveAspectRatio="none">
                  <path d="M0 15Q50 5 100 15T200 15" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
                </svg>
              </span>
            </h1>

            <p className="text-lg md:text-xl text-[#a2aab5] max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
              تعلّم القرآن الكريم أونلاين بسهولة وبطريقة يحبّها قلبك قبل لسانك. رحلة إيمانية متكاملة مع معلمين ومعلمات مجازين بأعلى الأسانيد ومرونة كاملة في المواعيد 24/7.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                id="whatsapp-chat-link" onClick={trackWhatsAppClick} href="https://wa.me/966565814697"
                target="_blank"
                rel="noreferrer"
                className="bg-white text-[#021026] px-10 py-4 rounded-2xl text-lg font-black shadow-[0_20px_40px_rgba(255,255,255,0.1)] hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                احجز حصتين مجانيتين
                <ArrowRight size={20} className="rotate-180" />
              </a>
              <a
                id="whatsapp-chat-link" onClick={trackWhatsAppClick} href="https://wa.me/966565814697"
                target="_blank"
                rel="noreferrer"
                className="bg-[#1a2e62]/40 backdrop-blur-md border border-[#ad9360]/40 text-white px-10 py-4 rounded-2xl text-lg font-bold hover:bg-[#1a2e62]/60 transition-all flex items-center justify-center gap-2"
              >
                تواصل واتساب
              </a>
            </div>

            <div className="flex items-center gap-6 justify-center lg:justify-start pt-8 border-t border-[#ad9360]/10">
              <div className="flex -space-x-3 rtl:space-x-reverse">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-[#021026] bg-[#1a2e62] flex items-center justify-center text-xs font-bold text-white overflow-hidden shadow-lg">
                    <div className="w-full h-full bg-linear-to-br from-[#ad9360] to-[#556183] opacity-60" />
                  </div>
                ))}
              </div>
              <p className="text-sm font-bold text-[#d5ccb1]">انضم إلى +1,400 طالب مبدع</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-5 relative hidden lg:block"
          >
            <div className="w-full aspect-square relative bg-linear-to-br from-[#1a2e62]/20 to-transparent rounded-[3rem] border border-[#ad9360]/20 flex items-center justify-center overflow-hidden diamond-glow">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
              <div className="relative z-10 w-64 h-80 bg-[#ad9360]/10 border-2 border-[#ad9360]/40 rounded-3xl flex flex-col items-center justify-center p-8 backdrop-blur-lg transform -rotate-6 shadow-2xl">
                <div className="w-20 h-20 bg-[#ad9360] rounded-full flex items-center justify-center text-4xl mb-6 shadow-xl">
                  📖
                </div>
                <div className="space-y-3 w-full">
                  <div className="h-2 w-3/4 bg-[#ad9360]/40 rounded-full mx-auto" />
                  <div className="h-2 w-1/2 bg-[#ad9360]/30 rounded-full mx-auto" />
                  <div className="h-2 w-2/3 bg-[#ad9360]/20 rounded-full mx-auto" />
                </div>
              </div>
              <div className="absolute top-1/2 right-1/4 w-32 h-32 bg-[#ad9360] rounded-full mix-blend-screen blur-[60px] opacity-20" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 bg-[#ad9360]/5 border-y border-[#ad9360]/10 py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          <StatCounter value={1400} label="طالب وطالبة" suffix="+" />
          <StatCounter value={100} label="معلم ومعلمة" suffix="+" />
          <StatCounter value={70} label="إجازة بالسند" suffix="+" />
          <StatCounter value={2500} label="حصة شهرياً" suffix="+" />
        </div>
      </section>

      {/* Problem & Solution Section */}
      <section className="py-24 relative overflow-hidden" id="about">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Left Column: Problem */}
          <div className="bg-[#1a2e62]/30 p-8 md:p-12 rounded-[2.5rem] border border-[#ad9360]/10 relative order-1 md:order-2">
            <div className="absolute -top-6 -right-6 w-16 h-16 bg-[#ad9360] rounded-2xl flex items-center justify-center text-3xl shadow-xl">
              ❓
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-white mb-4 border-r-4 border-[#ad9360] pr-6 text-right">
              لماذا يتوقف الكثيرون عن اكمال رحلة القرآن؟
            </h2>
            <p className="text-[#a2aab5] font-bold mb-8 pr-6 text-right">
              نحن ندرك هذه التحديات جيداً وتفاصيلها الدقيقة، ولذلك صممنا نظاماً يتلافاها تماماً بخطة عمل واضحة ومدروسة نصل بها معك إلى أفضل النتائج والإتقان.
            </p>
            <div className="space-y-6 mb-8">
              {[
                'يحفظون دون فهم حقيقي للمعنى.',
                'البداية بحماس ثم التوقف بسبب الملل.',
                'غياب المتابعة المستمرة والتقارير.',
                'أسلوب تعليم تقليدي لا يناسب العصر.',
                'عدم وجود خطة واضحة تناسب إمكانيات الفرد.'
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 group justify-start">
                  <div className="w-6 h-6 rounded-full bg-red-500/20 border border-red-500/40 flex items-center justify-center text-red-500 transition-all group-hover:scale-110">
                    <X size={14} />
                  </div>
                  <p className="text-sm md:text-lg font-bold text-[#a2aab5] group-hover:text-white transition-colors">{item}</p>
                </div>
              ))}
            </div>
            <a
              id="whatsapp-chat-link" onClick={trackWhatsAppClick} href="https://wa.me/966565814697"
              target="_blank"
              rel="noreferrer"
              className="bg-[#ad9360] text-[#021026] px-8 py-3 rounded-xl font-black shadow-xl hover:scale-105 active:scale-95 transition-all inline-flex items-center gap-2"
            >
              تواصل معنا الآن
            </a>
          </div>

          {/* Right Column: Solution */}
          <div className="space-y-8 text-right order-2 md:order-1">
            <h3 className="text-3xl md:text-4xl font-black leading-tight">
              <span className="text-white">في مؤسسة الماس، </span>
              <span className="text-[#ad9360]">الأمر مختلف تماماً </span>
            </h3>
            <p className="text-xl leading-relaxed font-medium">
              نحن لا نقدّم “حصص” فقط… بل نقدّم رحلة متكاملة مع القرآن مصممة خصيصاً لتناسب احتياجاتك وهدفك.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { title: 'خطة مخصصة', desc: 'نبدأ معك من مستواك الحقيقي وبسرعة تناسبك.', icon: <CheckCircle2 className="text-[#ad9360]" /> },
                { title: 'متابعة دورية', desc: 'تقارير أداء ومتابعة لضمان أفضل نتائج.', icon: <CheckCircle2 className="text-[#ad9360]" /> },
                { title: 'معلمون مجازون', desc: 'أعلى الأسانيد وأساليب تربوية حديثة.', icon: <CheckCircle2 className="text-[#ad9360]" /> },
                { title: 'رحلة ممتعة', desc: 'الهدف أن تحب القرآن وتعيش معه بقلبك.', icon: <CheckCircle2 className="text-[#ad9360]" /> },
              ].map((item, idx) => (
                <div key={idx} className="bg-[#042431] p-6 rounded-2xl border border-[#ad9360]/10 hover:border-[#ad9360]/40 transition-all group text-right">
                  <div className="mb-4 flex justify-start">{item.icon}</div>
                  <h4 className="text-lg font-black text-white mb-2">{item.title}</h4>
                  <p className="text-sm text-[#a2aab5] leading-relaxed group-hover:text-[#d5ccb1] transition-colors">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="py-24 bg-[#021026] relative overflow-hidden" id="who-we-are">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 text-right">
            <h2 className="text-4xl md:text-5xl font-black text-white">من نحن؟ </h2>
            <div className="space-y-6 text-lg text-[#d5ccb1] leading-relaxed font-medium">
              <p>
                مؤسسة الماس هي منصة تعليمية سعودية متخصصة في تعليم القرآن الكريم أونلاين، تهدف لتقديم تجربة تجمع بين الإتقان، المرونة، والارتباط الحقيقي بكتاب الله
              </p>
              <p>
                نخدم الرجال والنساء والأطفال حول العالم من خلال نخبة من المعلمين والمعلمات المجازين بالسند المتصل، والمدرّبين على التبسيط والتحبيب في العلم.
              </p>
              <p className="font-bold text-white border-r-4 border-[#ad9360] pr-4">
                نحن مؤسسة مرخّصة رسمياً في المملكة العربية السعودية 🇸🇦، نسعى لبناء بيئة تعليمية آمنة وموثوقة لكل طالب علم.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-4">
              <div className="flex items-center gap-4 justify-start">
                <div className="w-12 h-12 bg-[#ad9360]/10 rounded-xl flex items-center justify-center text-[#ad9360] shrink-0">
                  <Globe size={24} />
                </div>
                <p className="text-md font-bold leading-tight">نخدم أكثر من 1400 طالب حول العالم</p>
              </div>
              <div className="flex items-center gap-4 justify-start">
                <div className="w-12 h-12 bg-[#ad9360]/10 rounded-xl flex items-center justify-center text-[#ad9360] shrink-0">
                  <ShieldCheck size={24} />
                </div>
                <p className="text-md font-bold leading-tight">مؤسسة معتمدة ومرخصة رسمياً 🇸🇦</p>
              </div>
            </div>

            <a
              id="whatsapp-chat-link" onClick={trackWhatsAppClick} href="https://wa.me/966565814697"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 bg-[#ad9360] text-[#021026] px-10 py-4 rounded-2xl text-lg font-black shadow-2xl hover:scale-105 active:scale-95 transition-all"
            >
              <MessageSquare size={20} />
              تواصل معنا الآن
            </a>
          </div>
          <div>
            <div className="relative aspect-9/16 max-w-sm mx-auto rounded-[2.5rem] overflow-hidden border-8 border-[#ad9360]/20 shadow-[0_30px_60px_rgba(0,0,0,0.5)]">
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/kHPb8bJuO4c?autoplay=0&controls=1&rel=0"
                title="مؤسسة الماس سطاع"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-[#042431]/40" id="services">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-black text-white">ماذا ستتعلّم معنا؟</h2>
            <p className="text-[#ad9360] font-bold text-lg max-w-2xl mx-auto">
              برامج تعليمية شاملة تناسب جميع المستويات، من التأسيس إلى الإتقان.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="bg-[#021026] p-8 rounded-4xl border border-[#ad9360]/10 hover:border-[#ad9360]/50 transition-all group relative overflow-hidden text-right"
              >
                <div className="absolute top-0 left-0 w-24 h-24 bg-[#ad9360]/5 rounded-br-[4rem] group-hover:bg-[#ad9360]/10 transition-all" />
                <div className="w-16 h-16 bg-[#ad9360]/10 rounded-2xl flex items-center justify-center text-[#ad9360] mb-8 group-hover:bg-[#ad9360] group-hover:text-[#021026] transition-all">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-black text-white mb-4">{service.title}</h3>
                <p className="text-[#a2aab5] leading-relaxed group-hover:text-[#d5ccb1] transition-colors uppercase tracking-tight mb-8">
                  {service.description}
                </p>
                <a
                  id="whatsapp-chat-link" onClick={trackWhatsAppClick} href="https://wa.me/966565814697"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-[#ad9360]/10 border border-[#ad9360]/30 text-[#ad9360] px-6 py-2.5 rounded-xl text-sm font-black hover:bg-[#ad9360] hover:text-[#021026] transition-all"
                >
                  اطلب الخدمة الآن
                  <ArrowRight size={16} className="rotate-180" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Women Section Specialty */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-linear-to-br from-[#ad9360]/20 to-[#1a2e62]/20 rounded-4xl p-10 md:p-16 border border-[#ad9360]/30 text-center space-y-8 relative overflow-hidden backdrop-blur-xl">
            <div className="absolute top-[-20%] left-[-10%] w-64 h-64 bg-[#ad9360] rounded-full blur-[100px] opacity-10" />
            <div className="w-24 h-24 bg-[#ad9360] rounded-full mx-auto flex items-center justify-center text-5xl shadow-2xl mb-4">
              👩
            </div>
            <h2 className="text-2xl md:text-4xl font-black text-white">قسم خاص للنساء </h2>
            <p className="text-xl md:text-2xl text-[#d5ccb1] max-w-3xl mx-auto leading-relaxed">
              نوفر مدرسات متخصصات بخبرة عالية، لتعليمك أو تعليم أطفالك في بيئة مريحة وآمنة، مع فصول دراسية منفصلة وخصوصية تامة.
            </p>
            <div className="flex flex-row justify-center gap-4 sm:gap-12 pt-8">
              <div className="flex flex-col items-center">
                <ShieldCheck className="text-[#ad9360] mb-2" size={24} />
                <span className="text-xs sm:text-lg font-bold">خصوصية تامة</span>
              </div>
              <div className="flex flex-col items-center border-x border-[#ad9360]/20 px-4 sm:px-12">
                <Heart className="text-[#ad9360] mb-2" size={24} />
                <span className="text-xs sm:text-lg font-bold">أسلوب لطيف</span>
              </div>
              <div className="flex flex-col items-center">
                <Users className="text-[#ad9360] mb-2" size={24} />
                <span className="text-xs sm:text-lg font-bold">خبرة تربوية</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="py-24 bg-[#021026] relative overflow-hidden" id="why-us">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">لماذا نحن خيارك الأول؟</h2>
            <p className="text-[#ad9360] font-bold text-lg">نحن نؤمن بأن تعليم القرآن أمانة، ولذلك نقدم أفضل ما لدينا.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {[
              { title: 'مؤسسة مرخّصة رسميًا', desc: 'نعمل بضوابط رسمية سعودية 🇸🇦 تضمن أعلى معايير الجودة العلمية والتربوية.', icon: <ShieldCheck size={32} /> },
              { title: 'إجازات بالسند المتصل', desc: 'نخبة من الحفاظ الحاصلين على أعلى الأسانيد المتصلة إلى النبي ﷺ.', icon: <Award size={32} /> },
              { title: 'مرونة تغيير المعلم', desc: 'راحتك تهمنا، يمكنك طلب تغيير المعلم في أي وقت بسهولة تامة.', icon: <Users size={32} /> },
              { title: 'تقارير أداء دورية', desc: 'متابعة مستمرة تطلعك على مدى التقدم وتحدد نقاط التطوير اللازمة.', icon: <CheckCircle2 size={32} /> },
              { title: 'مواعيد تناسب جدولك', desc: 'اختر مواعيدك المناسبة في أي وقت 24/7 بمرونة كاملة.', icon: <Clock size={32} /> },
              { title: 'لكل أفراد العائلة', desc: 'أقسام منفصلة تضمن الخصوصية للرجال والنساء والأسلوب المناسب للأطفال.', icon: <Heart size={32} /> },
            ].map((f, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="bg-[#042431]/60 p-8 rounded-4xl border border-[#ad9360]/10 hover:border-[#ad9360]/40 transition-all text-right group"
              >
                <div className="w-14 h-14 bg-[#ad9360]/10 rounded-2xl flex items-center justify-center text-[#ad9360] mb-6 group-hover:bg-[#ad9360] group-hover:text-[#021026] transition-all">
                  {f.icon}
                </div>
                <h4 className="text-xl font-black text-white mb-3">{f.title}</h4>
                <p className="text-[#a2aab5] leading-relaxed font-medium text-sm">{f.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Golden Guarantee Card */}
          <div className="max-w-4xl mx-auto">
            <div className="bg-linear-to-br from-[#ad9360]/20 to-[#1a2e62]/20 rounded-[3rem] p-10 md:p-16 border-2 border-[#ad9360]/40 backdrop-blur-3xl relative overflow-hidden shadow-2xl text-center">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#ad9360]/10 rounded-full blur-[60px]" />
              <div className="relative z-10 space-y-6">
                <div className="inline-block px-4 py-1.5 rounded-full bg-[#ad9360] text-[#021026] text-xs font-black uppercase mb-4">
                  الضمان الذهبي 🛡️
                </div>
                <h3 className="text-2xl md:text-3xl font-black text-white italic max-w-xs mx-auto leading-tight">نحن نضمن لك <br /> رحلة تعليمية فريدة</h3>
                <p className="text-xl md:text-2xl text-[#d5ccb1] leading-relaxed font-medium">
                  "ثقتكم هي أغلى ما نملك، لذلك نمنحكم ضماناً ذهبياً يكفل لكم جودة التعليم وراحة البال... جرّب الآن حصتين مجانيتين وقرّر بنفسك."
                </p>
                <div className="flex items-center gap-4 justify-center pt-8">
                  <div className="w-14 h-14 bg-[#ad9360] rounded-full flex items-center justify-center text-[#021026] text-2xl shadow-xl">

                  </div>
                  <div className="text-right">
                    <p className="font-black text-white text-lg leading-none">مؤسسة الماس سطاع</p>
                    <p className="text-sm text-[#ad9360] font-bold">الإدارة العامة لعلوم القرآن</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Packages Section */}
      <section className="py-24 bg-[#042431]/20" id="pricing">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">باقاتنا التعليمية</h2>
            <p className="text-[#ad9360] font-bold text-lg">اختر الباقة التي تناسب احتياجاتك وأهدافك التعليمية</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: 'الباقة الأولى', price: 170, oldPrice: 250, lessons: 10, hours: 5, duration: 30 },
              { name: 'الباقة الثانية', price: 230, oldPrice: 350, lessons: 12, hours: 6, duration: 30 },
              { name: 'الباقة الثالثة', price: 285, oldPrice: 400, lessons: 14, hours: 7, duration: 30 },
              { name: 'الباقة الرابعة', price: 345, oldPrice: 450, lessons: 18, hours: 9, duration: 30 },
              { name: 'الباقة الخامسة', price: 400, oldPrice: 500, lessons: 28, hours: 14, duration: 30 },
              { name: 'الباقة السادسة', price: 460, oldPrice: 600, lessons: 32, hours: 16, duration: 30 },
            ].map((pkg, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="bg-[#021026] p-8 rounded-[3rem] border border-[#ad9360]/20 hover:border-[#ad9360]/60 transition-all text-right relative overflow-hidden group shadow-xl"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#ad9360]/5 rounded-full blur-3xl" />

                <h3 className="text-2xl font-black text-white mb-6 border-b border-[#ad9360]/10 pb-4">{pkg.name}</h3>

                <div className="mb-8 flex items-baseline gap-2 justify-start">
                  <span className="text-4xl font-black text-[#ad9360]">{pkg.price}</span>
                  <span className="text-[#a2aab5] font-bold">ريال / شهر</span>
                  <span className="text-[#a2aab5]/50 text-sm line-through ml-2">{pkg.oldPrice} ريال</span>
                </div>

                <ul className="space-y-4 mb-10 text-[#d5ccb1]">
                  <li className="flex items-center gap-3 font-bold justify-start">
                    <CheckCircle2 size={20} className="text-[#ad9360]" />
                    <span>{pkg.lessons} حصص في الشهر</span>
                  </li>
                  <li className="flex items-center gap-3 font-bold justify-start">
                    <CheckCircle2 size={20} className="text-[#ad9360]" />
                    <span>{pkg.hours} ساعات تعليمية</span>
                  </li>
                  <li className="flex items-center gap-3 font-bold justify-start">
                    <CheckCircle2 size={20} className="text-[#ad9360]" />
                    <span>{pkg.duration} دقيقة لكل حصة</span>
                  </li>
                  <li className="flex items-center gap-3 font-bold justify-start">
                    <CheckCircle2 size={20} className="text-[#ad9360]" />
                    <span>معلمون مجازون بالسند</span>
                  </li>
                </ul>

                <a
                  id="whatsapp-chat-link" onClick={trackWhatsAppClick} href={`https://wa.me/966565814697?text=أرغب في الاستفسار عن ${pkg.name}`}
                  target="_blank"
                  rel="noreferrer"
                  className="block w-full bg-[#ad9360]/10 border border-[#ad9360]/40 text-[#ad9360] py-4 rounded-2xl font-black text-center group-hover:bg-[#ad9360] group-hover:text-[#021026] transition-all text-lg shadow-lg"
                >
                  اشترك الآن
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Offers Section */}
      <section className="py-24" id="offers">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-end justify-between mb-16 gap-8 text-center lg:text-right">
            <div className="space-y-4 max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-black text-white">عروض الماس الحصرية </h2>
              <p className="text-xl text-[#ad9360] font-bold">لا تفوّت الفرصة… اشترك الآن واحصل على شهور إضافية مجاناً!</p>
            </div>
            <a
              id="whatsapp-chat-link" onClick={trackWhatsAppClick} href="https://wa.me/966565814697"
              target="_blank"
              rel="noreferrer"
              className="bg-[#ad9360] text-[#021026] px-10 py-4 rounded-2xl text-xl font-black text-center shadow-2xl hover:scale-105 active:scale-95 transition-all w-full lg:w-auto"
            >
              اشترك الآن
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { duration: 'شهرين', bonus: 'شهر مجاناً', color: 'bg-[#1a2e62]/40', border: 'border-[#ad9360]/20' },
              { duration: '6 شهور', bonus: '3 شهور مجاناً', color: 'bg-gradient-to-br from-[#ad9360]/30 to-[#1a2e62]/30', border: 'border-[#ad9360]/60', popular: true },
              { duration: 'سنة كاملة', bonus: '6 شهور مجاناً', color: 'bg-gradient-to-br from-[#ad9360] to-[#d5ccb1]', border: 'border-[#ad9360]', light: true },
            ].map((plan, idx) => (
              <div key={idx} className={`${plan.color} ${plan.border} p-8 rounded-[2.5rem] border relative overflow-hidden flex flex-col h-full group hover:scale-[1.02] transition-all text-right`}>
                {plan.popular && (
                  <div className="absolute top-6 left-[-35px] bg-red-600 text-white text-[10px] font-black py-1 px-10 transform -rotate-45 shadow-lg">
                    الأكثر طلباً
                  </div>
                )}
                <div className={`text-sm font-bold mb-2 uppercase ${plan.light ? 'text-[#021026]' : 'text-[#ad9360]'}`}>عرض</div>
                <h3 className={`text-xl md:text-2xl font-black mb-6 whitespace-nowrap ${plan.light ? 'text-[#021026]' : 'text-white'}`}>اشتراك {plan.duration}</h3>
                <div className={`${plan.light ? 'bg-[#021026] text-white' : 'bg-[#ad9360] text-[#021026]'} p-4 rounded-2xl font-black text-center text-lg mb-8 shadow-xl`}>
                  + {plan.bonus}
                </div>
                <ul className={`space-y-4 mb-8 grow ${plan.light ? 'text-[#021026]/80' : 'text-[#a2aab5]'}`}>
                  <li className="flex items-center gap-3 text-sm font-bold justify-start">
                    <CheckCircle2 size={18} className="shrink-0" />
                    <span>أفضل المعلمين المجازين</span>
                  </li>
                  <li className="flex items-center gap-3 text-sm font-bold justify-start">
                    <CheckCircle2 size={18} className="shrink-0" />
                    <span>مرونة في المواعيد 24/7</span>
                  </li>
                  <li className="flex items-center gap-3 text-sm font-bold justify-start">
                    <CheckCircle2 size={18} className="shrink-0" />
                    <span>ضمان كامل لاسترداد المبلغ</span>
                  </li>
                </ul>
                <a
                  id="whatsapp-chat-link" onClick={trackWhatsAppClick} href="https://wa.me/966565814697"
                  target="_blank"
                  rel="noreferrer"
                  className={`w-full py-4 rounded-xl font-black text-center text-lg transition-all ${plan.light ? 'bg-[#021026] text-white shadow-[0_10px_30px_rgba(0,0,0,0.3)]' : 'bg-white text-[#021026] shadow-xl'}`}
                >
                  اطلب الآن
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-[#042431]/40 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-black text-white">قالوا عن الماس</h2>
            <p className="text-[#ad9360] font-bold text-lg">آراء طلابنا وأولياء الأمور تجعلنا نفخر بما نقدمه.</p>
          </div>

          <div className="relative group px-0 md:px-12">
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              spaceBetween={20}
              slidesPerView={1}
              loop={true} // التكرار اللانهائي
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              pagination={{
                clickable: true,
                el: '.custom-pagination', // مكان النقاط المخصص
              }}
              navigation={{
                nextEl: '.swiper-button-next-custom',
                prevEl: '.swiper-button-prev-custom',
              }}
              breakpoints={{
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 3 }, // عرض 3 صور في الشاشات الكبيرة
              }}
              className="rounded-[2.5rem]"
            >
              {testimonialImages.map((img, i) => (
                <SwiperSlide key={i} className="pb-12">
                  <div className="px-2">
                    <img
                      src={img}
                      alt={`Testimonial ${i + 1}`}
                      className="w-full aspect-9/16 object-contain rounded-4xl shadow-2xl border-2 border-[#ad9360]/20 bg-[#021026] hover:border-[#ad9360]/60 transition-colors"
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            <button className="swiper-button-prev-custom absolute left-0 top-1/2 -translate-y-1/2 w-12 h-12 bg-[#ad9360] text-[#021026] rounded-full flex items-center justify-center transition-all z-20 shadow-xl hover:scale-110 active:scale-95 cursor-pointer">
              <ArrowRight className="rotate-180" size={24} />
            </button>

            <button className="swiper-button-next-custom absolute right-0 top-1/2 -translate-y-1/2 w-12 h-12 bg-[#ad9360] text-[#021026] rounded-full flex items-center justify-center transition-all z-20 shadow-xl hover:scale-110 active:scale-95 cursor-pointer">
              <ArrowRight size={24} />
            </button>

            <div className="custom-pagination flex justify-center gap-3 mt-8"></div>
          </div>
        </div>

        <style>{`
        .custom-pagination .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          background: rgba(173, 147, 96, 0.2) !important;
          opacity: 1;
          border-radius: 99px;
          transition: all 0.3s ease;
        }
        .custom-pagination .swiper-pagination-bullet-active {
          background: #ad9360 !important;
          width: 32px !important;
        }
      `}</style>
      </section>

      {/* Contact Section */}
      <section className="py-24 overflow-hidden relative" id="contact">
        <div className="max-w-4xl mx-auto px-6 space-y-16 relative z-10">
          <div className="text-center space-y-6">
            <h2 className="text-4xl md:text-6xl font-black text-white">تواصل معنا</h2>
            <p className="text-xl text-[#ad9360] font-bold">ابدأ رحلتك اليوم... نحن هنا للإجابة على كل استفساراتك.</p>
          </div>

          {/* Main Action Card */}
          <div className="bg-[#042431]/60 backdrop-blur-md p-10 md:p-16 rounded-[3rem] border border-[#ad9360]/20 space-y-8 shadow-2xl text-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-linear-to-br from-[#ad9360]/5 to-transparent opacity-50" />
            <div className="relative z-10 space-y-6">
              <h3 className="text-3xl md:text-4xl font-black text-white italic">هل أنت مستعد للبداية؟</h3>
              <p className="text-[#a2aab5] font-bold text-lg max-w-2xl mx-auto">
                لا تؤجل بداية علاقتك مع القرآن… تواصل معنا مباشرة عبر واتساب لحجز حصتك المجانية وتحديد مستواك.
              </p>
              <a
                id="whatsapp-chat-link" onClick={trackWhatsAppClick} href="https://wa.me/966565814697"
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full md:w-auto bg-[#ad9360] text-[#021026] px-12 py-5 rounded-2xl font-black text-xl shadow-[0_20px_40px_rgba(173,147,96,0.3)] items-center justify-center gap-3 hover:scale-105 active:scale-95 transition-all"
              >
                <MessageSquare size={28} />
                احجز حصتك عبر واتساب الآن
              </a>
              <div className="flex justify-center gap-8 pt-8 border-t border-[#ad9360]/10">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-sm font-bold text-[#a2aab5]">متاحون الآن</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck size={18} className="text-[#ad9360]" />
                  <span className="text-sm font-bold text-[#a2aab5]">خصوصية تامة</span>
                </div>
              </div>
            </div>
          </div>

          {/* Secondary Contact Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: 'واتساب مباشر', val: '+966 56 581 4697', icon: <MessageSquare className="text-[#ad9360]" /> },
              { label: 'البريد الإلكتروني', val: 'almassatie@gmail.com', icon: <ArrowRight className="text-[#ad9360] rotate-180" /> },
              { label: 'المقر الرئيسي', val: 'المملكة العربية السعودية', icon: <Globe className="text-[#ad9360]" /> },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center bg-[#1a2e62]/20 p-8 rounded-3xl border border-[#ad9360]/10 hover:border-[#ad9360]/40 transition-all cursor-pointer group">
                <div className="w-14 h-14 bg-[#021026] rounded-2xl flex items-center justify-center shadow-lg mb-4 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <div className="text-xs text-[#ad9360] font-bold mb-2 uppercase tracking-widest">{item.label}</div>
                <div className="text-lg font-black text-white">{item.val}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative background shape */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[#ad9360]/5 blur-[120px] rounded-full pointer-events-none -z-10" />
      </section>

      {/* Footer */}
      <footer className="py-20 bg-[#020d1e] border-t border-[#ad9360]/10 z-10 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20 text-right">
            <div className="space-y-6">
              <div className="flex items-center gap-3 justify-start">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-[#021026] text-xl shadow-lg">
                  <img src="/logo.png" alt="Footer Logo" />
                </div>
                <span className="text-2xl font-black text-white">مؤسسة الماس</span>
              </div>
              <p className="text-[#a2aab5] leading-relaxed font-medium">
                شريككم في رحلة القرآن الكريم، نقدم تعليمًا متميزًا يجمع بين الأصالة والتكنولوجيا لتمكين المسلمين حول العالم من إتقان كتاب الله.
              </p>
              <div className="flex gap-4 justify-start">
                {[
                  { icon: <MessageSquare size={18} />, href: 'https://wa.me/966565814697' },
                  { icon: <Instagram size={18} />, href: 'https://www.instagram.com/almas_satie?' },
                  { icon: <Facebook size={18} />, href: 'https://facebook.com/almas_sa' },
                ].map((social, i) => (
                  <a key={i} href={social.href} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-[#1a2e62] border border-[#ad9360]/20 flex items-center justify-center text-[#ad9360] hover:bg-[#ad9360] hover:text-[#021026] transition-all">
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xl font-black text-white mb-8 border-r-4 border-[#ad9360] pr-4">روابط سريعة</h4>
              <ul className="space-y-4">
                {navLinks.map((link, i) => (
                  <li key={i}>
                    <a href={link.href} className="text-[#a2aab5] hover:text-[#ad9360] transition-colors font-bold flex items-center gap-2 justify-start">
                      <ArrowRight size={14} className="rotate-180" />
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-black text-white mb-8 border-r-4 border-[#ad9360] pr-4">خدماتنا</h4>
              <ul className="space-y-4">
                {['تحفيظ القرآن', 'تجويد وتلاوة', 'قسم خاص للنساء', 'إجازات بالسند', 'تأسيس أطفال'].map((item, i) => (
                  <li key={i}>
                    <span className="text-[#a2aab5] font-bold flex items-center gap-2 justify-start">
                      <CheckCircle2 size={14} className="text-[#ad9360]" />
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#1a2e62]/20 p-8 rounded-3xl border border-[#ad9360]/10 flex flex-col items-center justify-center text-center space-y-4 shadow-xl">
              <div className="w-20 h-20 bg-[#ad9360]/10 rounded-full flex items-center justify-center text-4xl mb-2">🇸🇦</div>
              <p className="text-sm font-bold text-white mb-0">مقرنا الرئيسي في المملكة العربية السعودية</p>
              <span className="text-xs text-[#ad9360] uppercase tracking-widest font-black leading-none mt-0">مرخصة رسمياً</span>
            </div>
          </div>

          <div className="text-center pt-12 border-t border-[#ad9360]/10">
            <p className="text-sm text-[#a2aab5] font-bold">
              جميع الحقوق محفوظة © {new Date().getFullYear()} مؤسسة الماس سطاع لعلوم القرآن.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
