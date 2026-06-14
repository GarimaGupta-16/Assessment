/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Bot, 
  Mic, 
  Code, 
  Trophy, 
  ArrowRight, 
  ExternalLink, 
  Mail, 
  Send, 
  Award, 
  Calendar, 
  Clock, 
  Eye, 
  X, 
  Check, 
  User, 
  Menu,
  Sparkles,
  BookOpen,
  Sigma,
  Beaker,
  Terminal,
  Rocket,
  Download,
  Notebook,
  Heart,
  ChevronLeft,
  ChevronRight,
  MessageSquareCode
} from 'lucide-react';

import { PROJECTS, BLOGS, MILESTONES, CLUBS, CERTIFICATES, TESTIMONIALS } from './data';
import { Project, Blog, Certificate, Milestone, Club, Testimonial } from './types';
import { BlogModal, CertificateModal, ProjectModal, AcademicModal } from './components/Modals';

export default function App() {
  // --- STATE SYSTEM ---
  const [typedText, setTypedText] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'academic' | 'competition' | 'participation'>('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Modals state
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeAcademic, setActiveAcademic] = useState<'math' | 'science' | 'cs' | null>(null);
  const [showResumeModal, setShowResumeModal] = useState(false);

  // Feedback form states
  const [nameInput, setNameInput] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [subjectInput, setSubjectInput] = useState('');
  const [messageInput, setMessageInput] = useState('');
  const [formSuccess, setFormSuccess] = useState(false);
  const [sentMessages, setSentMessages] = useState<{name: string, email: string, subject: string, message: string, date: string}[]>([]);
  const [showInbox, setShowInbox] = useState(false);

  // Testimonial custom reviews
  const [testimonials, setTestimonials] = useState<Testimonial[]>(TESTIMONIALS);
  const [reviewName, setReviewName] = useState('');
  const [reviewRole, setReviewRole] = useState('');
  const [reviewQuote, setReviewQuote] = useState('');
  const [testiIndex, setTestiIndex] = useState(0);
  const [reviewSuccess, setReviewSuccess] = useState(false);
  const [showAddReview, setShowAddReview] = useState(false);

  // --- TYPING ANIMATION ENGINE ---
  const words = ['Coder.', 'Speaker.', 'Innovator.', 'Aerospace Enthusiast.'];
  const [wordIdx, setWordIdx] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [blink, setBlink] = useState(true);

  // Load local storage messages and reviews
  useEffect(() => {
    const savedMsg = localStorage.getItem('aarav_sent_messages');
    if (savedMsg) {
      try { setSentMessages(JSON.parse(savedMsg)); } catch(_) {}
    }
    const savedTesti = localStorage.getItem('aarav_custom_testimonials');
    if (savedTesti) {
      try {
        const parsed = JSON.parse(savedTesti);
        setTestimonials([...TESTIMONIALS, ...parsed]);
      } catch(_) {}
    }
  }, []);

  // Cursor Blink interval
  useEffect(() => {
    const blinkTimer = setInterval(() => {
      setBlink((b) => !b);
    }, 530);
    return () => clearInterval(blinkTimer);
  }, []);

  // Word typing animation transitions
  useEffect(() => {
    if (subIndex === words[wordIdx].length + 1 && !reverse) {
      const waitTimer = setTimeout(() => setReverse(true), 2100);
      return () => clearTimeout(waitTimer);
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setWordIdx((prev) => (prev + 1) % words.length);
      return;
    }

    const typeTimer = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
      setTypedText(words[wordIdx].substring(0, subIndex + (reverse ? -1 : 1)));
    }, reverse ? 65 : 110);

    return () => clearTimeout(typeTimer);
  }, [subIndex, reverse, wordIdx]);


  // --- FORM HANDLERS ---
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim() || !emailInput.trim() || !messageInput.trim()) return;

    const newMsg = {
      name: nameInput,
      email: emailInput,
      subject: subjectInput || 'Inquiry regarding aerospace/collaborative coding',
      message: messageInput,
      date: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
    };

    const updated = [newMsg, ...sentMessages];
    setSentMessages(updated);
    localStorage.setItem('aarav_sent_messages', JSON.stringify(updated));

    setFormSuccess(true);
    setNameInput('');
    setEmailInput('');
    setSubjectInput('');
    setMessageInput('');

    setTimeout(() => {
      setFormSuccess(false);
    }, 5000);
  };

  const handleCreateReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewQuote.trim() || !reviewRole.trim()) return;

    const newTesti: Testimonial = {
      id: `custom_${Date.now()}`,
      quote: reviewQuote,
      author: reviewName,
      role: reviewRole,
      initials: reviewName.split(' ').map(n => n.charAt(0)).join('').toUpperCase().slice(0, 2),
      colorTheme: Math.random() > 0.5 ? 'blue' : 'gold'
    };

    const customOnly = testimonials.filter(t => t.id.startsWith('custom_'));
    const updatedCustom = [...customOnly, newTesti];
    localStorage.setItem('aarav_custom_testimonials', JSON.stringify(updatedCustom));

    const allUpdated = [...TESTIMONIALS, ...updatedCustom];
    setTestimonials(allUpdated);
    setTestiIndex(allUpdated.length - 1); // jump to newly added

    setReviewSuccess(true);
    setReviewName('');
    setReviewRole('');
    setReviewQuote('');

    setTimeout(() => {
      setReviewSuccess(false);
      setShowAddReview(false);
    }, 3000);
  };

  const handleDownloadCV = () => {
    // Show a beautiful printed format resume modal!
    setShowResumeModal(true);
  };

  const clearInbox = () => {
    setSentMessages([]);
    localStorage.removeItem('aarav_sent_messages');
  };

  const filteredCerts = CERTIFICATES.filter(cert => {
    if (activeTab === 'all') return true;
    return cert.category === activeTab;
  });

  const nextTestimonial = () => {
    setTestiIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setTestiIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="bg-[#0A0E1A] text-[#dfe2f3] min-h-screen font-sans selection:bg-[#F5C518] selection:text-black antialiased relative">
      
      {/* HEADER NAVBAR */}
      <header id="nav-header" className="fixed top-0 w-full z-40 bg-[#0A0E1A]/90 backdrop-blur-md border-b border-[#1E293B] shadow-sm">
        <nav className="flex justify-between items-center h-16 px-6 md:px-20 max-w-7xl mx-auto">
          {/* Logo */}
          <div className="font-display text-xl md:text-2xl font-black text-[#F5C518] tracking-tight flex items-center gap-2 select-none">
            <span className="w-2.5 h-2.5 bg-brand-blue rounded-full"></span>
            Aarav.dev
          </div>

          {/* Desktop navigation menu */}
          <div className="hidden md:flex items-center space-x-10">
            <a className="font-sans text-[13px] tracking-wide font-medium text-[#94A3B8] hover:text-[#F5C518] transition-colors" href="#about">About</a>
            <a className="font-sans text-[13px] tracking-wide font-medium text-[#94A3B8] hover:text-[#F5C518] transition-colors" href="#academic">Academic</a>
            <a className="font-sans text-[13px] tracking-wide font-medium text-[#94A3B8] hover:text-[#F5C518] transition-colors" href="#timeline">Milestones</a>
            <a className="font-sans text-[13px] tracking-wide font-medium text-[#94A3B8] hover:text-[#F5C518] transition-colors" href="#projects">Projects</a>
            <a className="font-sans text-[13px] tracking-wide font-medium text-[#94A3B8] hover:text-[#F5C518] transition-colors" href="#credentials">Certificates</a>
            <a className="font-sans text-[13px] tracking-wide font-medium text-[#94A3B8] hover:text-[#F5C518] transition-colors" href="#contact">Contact</a>
          </div>

          {/* Download Resume Launch Switcher */}
          <div className="flex items-center gap-2">
            <button 
              type="button"
              onClick={handleDownloadCV}
              className="px-4.5 py-1.5 md:py-2 border-2 border-[#F5C518] text-[#F5C518] rounded-lg font-bold text-xs hover:bg-[#F5C518] hover:text-black transition-all active:scale-[0.97] flex items-center gap-1.5 cursor-pointer"
            >
              <Download size={13} />
              <span className="hidden sm:inline">Download CV</span>
              <span className="sm:hidden">CV</span>
            </button>

            {/* Mobile menu trigger */}
            <button 
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-400 hover:text-white rounded-lg md:hidden border border-[#1E293B]"
              aria-label="Toggle menu"
            >
              <Menu size={16} />
            </button>
          </div>
        </nav>

        {/* Mobile slide drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0A0E1A] border-b border-[#1E293B] px-6 py-4 space-y-4 font-mono text-xs text-[#94A3B8]">
            <a onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-white" href="#about">{'//'} about_me</a>
            <a onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-white" href="#academic">{'//'} academic_stats</a>
            <a onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-white" href="#timeline">{'//'} milestones_clubs</a>
            <a onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-white" href="#projects">{'//'} featured_projects</a>
            <a onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-white" href="#credentials">{'//'} certificates</a>
            <a onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-white" href="#contact">{'//'} contact</a>
          </div>
        )}
      </header>


      {/* HERO HERO HERO CONTAINER */}
      <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 pt-24 overflow-hidden select-none">
        
        {/* Absolute Background Ambient Glow lines */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-blue/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="relative z-10 space-y-4 max-w-4xl mx-auto flex flex-col items-center">
          {/* Headline badge */}
          <span className="text-[11px] font-mono tracking-widest text-[#F5C518] uppercase bg-[#F5C518]/10 px-3.5 py-1 rounded-full font-semibold border border-[#F5C518]/25 flex items-center gap-1.5">
            <Sparkles size={11} className="animate-pulse" />
            CLASS RANK 1 STUDENT IN DELHI
          </span>

          <h1 className="font-display text-[#dfe2f3] text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight pt-2">
            Aarav Sharma
          </h1>
          
          <div className="font-sans text-xl sm:text-2xl text-slate-400 font-medium">
            I am a <span className="text-[#F5C518] border-r-2 border-[#F5C518] pr-1" style={{ animation: blink ? 'none' : 'transparent border-color' }}>{typedText}</span>
          </div>

          <p className="text-slate-400 max-w-lg mx-auto text-xs sm:text-sm leading-relaxed pt-2">
            Pioneering IoT smart hydroponics devices, solving algebraic physics parameters, and tutoring visual code structures to middle school greenhorns.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-6">
            <a 
              href="#about"
              className="px-6 py-3 bg-primary-container text-on-primary-container rounded-lg font-bold text-sm hover:brightness-110 shadow-lg shadow-[#F5C518]/10 transition-all active:scale-95"
            >
              Explore My Journey
            </a>
            <a 
              href="#projects"
              className="px-6 py-3 border-2 border-secondary text-secondary rounded-lg font-bold text-sm hover:bg-secondary/10 transition-all active:scale-95"
            >
              View Projects
            </a>
          </div>

          {/* Quick stats panel */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-3xl w-full pt-16">
            <a 
              href="#academic" 
              className="p-5.5 rounded-xl bg-[#111827] border border-[#1E293B] hover:border-[#F5C518] transition-all group hover:-translate-y-1 block duration-300"
            >
              <div className="text-3xl font-extrabold text-[#F5C518] mb-1 group-hover:scale-105 transition-transform">92%</div>
              <div className="text-[#94A3B8] font-mono text-[11px] tracking-wider uppercase">Academic Score</div>
              <span className="text-[9px] text-[#0566D9] font-mono mt-2 block opacity-0 group-hover:opacity-100 transition-opacity">
                Inspect Report Card →
              </span>
            </a>

            <a 
              href="#timeline" 
              className="p-5.5 rounded-xl bg-[#111827] border border-[#1E293B] hover:border-[#F5C518] transition-all group hover:-translate-y-1 block duration-300"
            >
              <div className="text-3xl font-extrabold text-[#F5C518] mb-1 group-hover:scale-105 transition-transform">5+</div>
              <div className="text-[#94A3B8] font-mono text-[11px] tracking-wider uppercase">Clubs &amp; Societies</div>
              <span className="text-[9px] text-[#0566D9] font-mono mt-2 block opacity-0 group-hover:opacity-100 transition-opacity">
                View Roles →
              </span>
            </a>

            <a 
              href="#credentials" 
              className="p-5.5 rounded-xl bg-[#111827] border border-[#1E293B] hover:border-[#F5C518] transition-all group hover:-translate-y-1 block duration-300"
            >
              <div className="text-3xl font-extrabold text-[#F5C518] mb-1 group-hover:scale-105 transition-transform">10+</div>
              <div className="text-[#94A3B8] font-mono text-[11px] tracking-wider uppercase">Prestigious Awards</div>
              <span className="text-[9px] text-[#0566D9] font-mono mt-2 block opacity-0 group-hover:opacity-100 transition-opacity">
                Verify Credentials →
              </span>
            </a>
          </div>
        </div>

        {/* Downward indicator arrow */}
        <div className="pt-20 text-slate-500 animate-bounce">
          <span className="text-[10px] font-mono block mb-1">SCROLL_DOWN</span>
          <span className="material-symbols-outlined text-sm flex justify-center">↓</span>
        </div>
      </section>


      {/* SECTION 2: ABOUT ME SECTION */}
      <section id="about" className="py-24 max-w-7xl mx-auto px-6 md:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Portrait Grid Left Column */}
          <div className="lg:col-span-5 relative group">
            <div className="absolute -inset-2 border-2 border-[#F5C518] rounded-2xl opacity-40 group-hover:opacity-80 transition-opacity group-hover:-inset-3 duration-500"></div>
            <img 
              alt="Portrait of Aarav Sharma" 
              className="w-full h-auto rounded-xl relative z-10 grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl h-96 object-cover object-top" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBqHB7dzZ4EGtpOmxL_lx14fNHK3hmJzjoRlFeo7ZoDgfIQrE6uQfUWRDrga8bWCsk-rw9DKTeQ22h4x5zjvrpdAVyBbyLMOkSjPCdN7wpH5nGd2NwfqL0QKi_ymhQYEiJ5HcCwXPRR9TNJ0Y8K9EP34EgEAFOhBVJwc_-ixAFrO3sIkQAbCe5VUckg_4CVXfzIhW2VZxBQDG-LN6HP8HCTssqXj-SeROVSjRTdTYXQLmwquXGG4o7FK2DCTVxzWemSpOaiYjSWrxM"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Info Details Right Column */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-white tracking-tight flex items-center gap-2">
              <User className="text-[#F5C518] w-7 h-7" />
              About Me
            </h2>
            
            <div className="flex flex-wrap gap-2.5">
              <span className="px-3.5 py-1 bg-[#1E293B] text-[#F5C518] rounded-full font-mono text-[11px] font-semibold border border-brand-border">Grade 8</span>
              <span className="px-3.5 py-1 bg-[#1E293B] text-[#F5C518] rounded-full font-mono text-[11px] font-semibold border border-brand-border">Sunrise School</span>
              <span className="px-3.5 py-1 bg-[#1E293B] text-[#F5C518] rounded-full font-mono text-[11px] font-semibold border border-brand-border">Delhi</span>
            </div>

            <p className="font-sans text-slate-300 text-sm md:text-base leading-relaxed">
              I am a passionate 8th-grade student at Sunrise School, Delhi, driven by curiosity and a love for building things. Whether it's complex mathematical equations or long lines of functional code, I find geometric beauty in logic and precision. I study physics, draft orbital gravity trajectories, and develop modular apps in React.
            </p>

            <blockquote className="border-l-4 border-[#0566D9] bg-[#111827] p-4 text-xs italic text-slate-400">
              "Logic is the beginning of wisdom, but the catalyst for creation." 
            </blockquote>

            <div className="pt-2">
              <span className="inline-flex items-center gap-2 px-5 py-3 bg-[#0566D9]/10 border border-[#0566D9]/60 text-secondary rounded-xl font-bold font-sans text-xs md:text-sm transition-transform hover:scale-[1.02]">
                <Rocket className="text-[#F5C518] animate-bounce w-4 h-4" />
                Career Goal: Aerospace Engineer
              </span>
            </div>
          </div>
        </div>

        {/* SECTION 2.5: ACADEMIC PERFORMANCE DRILL-DOWN */}
        <div id="academic" className="pt-28 space-y-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 pb-2 border-b border-[#1E293B]">
            <div>
              <h3 className="font-display text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
                <BookOpen className="text-secondary w-6 h-6" />
                Academic Performance
              </h3>
              <p className="text-[#94A3B8] text-xs mt-1">Click on any core department for syllabus outline, lab files, and teacher metrics.</p>
            </div>
            
            <div className="text-right flex flex-col items-start md:items-end">
              <div className="text-[#F5C518] font-bold text-lg font-mono">92% Overall Aggregate</div>
              <div className="w-60 h-2 bg-[#1E293B] rounded-full overflow-hidden mt-1.5">
                <div className="h-full bg-[#F5C518] transition-all duration-1000" style={{ width: '92%' }}></div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Math Card */}
            <div 
              onClick={() => setActiveAcademic('math')}
              className="bento-card p-6.5 rounded-xl inner-glow cursor-pointer hover:border-[#F5C518] group relative overflow-hidden"
            >
              <div className="flex justify-between items-start mb-6">
                <Sigma className="text-[#adc6ff] w-8 h-8 group-hover:scale-110 transition-transform" />
                <span className="px-2.5 py-0.5 bg-[#F5C518] text-black rounded text-[11px] font-bold">A+</span>
              </div>
              <h4 className="text-base font-bold text-white mb-2">Mathematics</h4>
              <p className="text-xs text-[#94A3B8] leading-relaxed">Top of class in algebraic foundations, geometric transformations, and coordinate graphing.</p>
              <div className="text-[10px] text-[#0566D9] font-mono mt-4 font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                Inspect Curriculum →
              </div>
            </div>

            {/* Science Card */}
            <div 
              onClick={() => setActiveAcademic('science')}
              className="bento-card p-6.5 rounded-xl inner-glow cursor-pointer hover:border-[#adc6ff] group relative overflow-hidden"
            >
              <div className="flex justify-between items-start mb-6">
                <Beaker className="text-[#adc6ff] w-8 h-8 group-hover:scale-110 transition-transform" />
                <span className="px-2.5 py-0.5 bg-[#0566D9] text-white rounded text-[11px] font-bold">A</span>
              </div>
              <h4 className="text-base font-bold text-white mb-2">Science</h4>
              <p className="text-xs text-[#94A3B8] leading-relaxed">Focused on general mechanics, light wave refraction matrices, and solar irrigation systems.</p>
              <div className="text-[10px] text-[#0566D9] font-mono mt-4 font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                Inspect Curriculum →
              </div>
            </div>

            {/* CS Card */}
            <div 
              onClick={() => setActiveAcademic('cs')}
              className="bento-card p-6.5 rounded-xl inner-glow cursor-pointer hover:border-[#F5C518] group relative overflow-hidden"
            >
              <div className="flex justify-between items-start mb-6">
                <Terminal className="text-[#adc6ff] w-8 h-8 group-hover:scale-110 transition-transform" />
                <span className="px-2.5 py-0.5 bg-[#F5C518] text-black rounded text-[11px] font-bold">A+</span>
              </div>
              <h4 className="text-base font-bold text-white mb-2">Computer Science</h4>
              <p className="text-xs text-[#94A3B8] leading-relaxed">Advanced proficiency in Python procedural structures, Arduino firmware arrays, and react bindings.</p>
              <div className="text-[10px] text-[#0566D9] font-mono mt-4 font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                Inspect Curriculum →
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* SECTION 3: MILESTONES & CLUBS SECTION */}
      <section id="timeline" className="py-24 bg-[#0a0e1a] border-y border-[#1E293B]">
        <div className="max-w-7xl mx-auto px-6 md:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Milestones Left Column (7 cols) */}
            <div className="lg:col-span-7 space-y-12">
              <div>
                <h2 className="font-display text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
                  <Award className="text-[#F5C518] w-7 h-7" />
                  Milestones &amp; Achievements
                </h2>
                <p className="text-slate-400 text-xs mt-1">Historical timeline of competitive high school Olympiads and hackathons.</p>
              </div>

              <div className="relative pl-6 border-l-2 border-[#1E293B] space-y-10">
                {MILESTONES.map((milestone) => {
                  let badgeColor = '';
                  let badgeBorder = '';
                  let dotColor = '';

                  if (milestone.badgeType === 'gold') {
                    badgeColor = 'bg-[#F5C518]/10 text-[#F5C518] border-[#F5C518]/30';
                    dotColor = 'bg-[#F5C518]';
                  } else if (milestone.badgeType === 'silver') {
                    badgeColor = 'bg-[#adc6ff]/10 text-[#adc6ff] border-[#adc6ff]/30';
                    dotColor = 'bg-[#adc6ff]';
                  } else {
                    badgeColor = 'bg-slate-700/20 text-slate-300 border-slate-600/40';
                    dotColor = 'bg-slate-400';
                  }

                  return (
                    <div key={milestone.id} className="relative group hover:scale-[1.01] transition-transform">
                      {/* Timeline Node ball */}
                      <div className={`absolute -left-8.5 top-1.5 w-4.5 h-4.5 ${dotColor} rounded-full border-4 border-[#0A0E1A]`}></div>
                      
                      <div className="bg-[#111827] p-6 rounded-xl border-l-4 border-[#F5C518] border border-[#1E293B] shadow-md space-y-3">
                        <div className="flex justify-between items-start gap-4">
                          <h4 className="text-base font-bold text-white tracking-tight">{milestone.title}</h4>
                          <span className={`px-2.5 py-0.5 border text-[9px] font-mono uppercase font-bold tracking-wider rounded-md ${badgeColor}`}>
                            {milestone.badge}
                          </span>
                        </div>
                        <p className="text-xs text-[#94A3B8] leading-relaxed">{milestone.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Clubs Right Column (5 cols) */}
            <div className="lg:col-span-5 space-y-12">
              <div>
                <h2 className="font-display text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
                  <Bot className="text-secondary w-7 h-7" />
                  Clubs &amp; Societies
                </h2>
                <p className="text-slate-400 text-xs mt-1">Active leadership and team play initiatives outside standard classrooms.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {CLUBS.map((club) => {
                  let IconComponent = Bot;
                  if (club.icon === 'Mic') IconComponent = Mic;
                  else if (club.icon === 'Code') IconComponent = Code;
                  else if (club.icon === 'Basketball') IconComponent = Trophy;

                  return (
                    <div 
                      key={club.id} 
                      className="p-5 rounded-xl bg-[#111827] border border-[#1E293B] hover:border-[#F5C518] transition-all group hover:-translate-y-1 block"
                    >
                      <IconComponent className="text-[#adc6ff] w-10 h-10 mb-4 group-hover:scale-105 transition-transform" />
                      <h4 className="font-bold text-xs sm:text-sm text-white mb-1 leading-tight">{club.title}</h4>
                      <p className="text-[10px] font-mono text-[#F5C518] font-bold uppercase">{club.role}</p>
                      <p className="text-[11px] text-[#94A3B8] mt-2.5 leading-normal font-sans">{club.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* SECTION 4: DETAILED PROJECTS */}
      <section id="projects" className="py-24 max-w-7xl mx-auto px-6 md:px-20 space-y-12">
        <div>
          <span className="text-[10px] font-mono text-[#F5C518] tracking-widest block uppercase font-bold text-center sm:text-left">
            INTERACTIVE PORTFOLIOS
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-white tracking-tight mt-1 text-center sm:text-left">
            Featured Projects
          </h2>
          <p className="text-[#94A3B8] text-xs mt-1 text-center sm:text-left">Click on any project to read technical summaries and access its LIVE functional hardware/algorithm simulator!</p>
        </div>

        {/* Bento-like Grid layout mimicking layout of Aarav.dev */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Smart Hydroponics Left Container (Takes 7 cols) */}
          <div 
            onClick={() => setSelectedProject(PROJECTS[0])}
            className="md:col-span-7 group relative overflow-hidden rounded-2xl aspect-square md:aspect-auto min-h-[420px] border border-[#1E293B] cursor-pointer"
          >
            {/* Background Image */}
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
              style={{ backgroundImage: `url('${PROJECTS[0].image}')` }}
            ></div>
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
            <div className="absolute inset-0 bg-[#F5C518]/0 group-hover:bg-[#F5C518]/5 transition-colors duration-300"></div>
            
            {/* Project Content overlay */}
            <div className="absolute bottom-0 left-0 p-6 sm:p-8 w-full space-y-3">
              <div className="flex gap-2">
                <span className="px-2.5 py-0.5 bg-[#0566D9]/80 text-white font-mono text-[9px] uppercase tracking-wider rounded-full">Coding</span>
                <span className="px-2.5 py-0.5 bg-[#0566D9]/80 text-white font-mono text-[9px] uppercase tracking-wider rounded-full">Science</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight group-hover:text-[#F5C518] transition-colors">
                {PROJECTS[0].title}
              </h3>
              <p className="text-xs text-[#94A3B8] font-sans leading-relaxed line-clamp-2 max-w-lg">
                Related directly on micro-controllers (ESP32) and photo-active responsive arrays. Press to launch simulator and inject custom telemetry commands on light cycles.
              </p>
              
              <div className="pt-2">
                <span className="inline-flex items-center gap-1.5 py-1.5 px-4 bg-primary-container text-on-primary-container font-black text-[11px] rounded transition-transform group-hover:scale-105">
                  Play Simulation Device
                  <ArrowRight size={12} />
                </span>
              </div>
            </div>
          </div>

          {/* Right column stacking 2 smaller project blocks (Takes 5 cols) */}
          <div className="md:col-span-5 flex flex-col gap-6">
            
            {/* AlgoViz (HTML5 / React columnar sorting block) */}
            <div 
              onClick={() => setSelectedProject(PROJECTS[1])}
              className="group relative overflow-hidden rounded-2xl min-h-[200px] border border-[#1E293B] cursor-pointer flex-1"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                style={{ backgroundImage: `url('${PROJECTS[1].image}')` }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 p-6 w-full space-y-2">
                <span className="px-2 py-0.5 bg-[#0566D9]/80 text-white text-[9px] uppercase tracking-wider rounded font-mono inline-block">Web</span>
                <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-[#F5C518] transition-colors">{PROJECTS[1].title}</h3>
                <button type="button" className="text-[#F5C518] font-bold text-[10px] flex items-center gap-1.5">
                  View Live Visualizer <ArrowRight size={10} />
                </button>
              </div>
            </div>

            {/* Space-Time Distortion */}
            <div 
              onClick={() => setSelectedProject(PROJECTS[2])}
              className="group relative overflow-hidden rounded-2xl min-h-[200px] border border-[#1E293B] cursor-pointer flex-1"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                style={{ backgroundImage: `url('${PROJECTS[2].image}')` }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 p-6 w-full space-y-2">
                <span className="px-2 py-0.5 bg-[#0566D9]/80 text-white text-[9px] uppercase tracking-wider rounded font-mono inline-block">Science</span>
                <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-[#F5C518] transition-colors">{PROJECTS[2].title}</h3>
                <button type="button" className="text-[#F5C518] font-bold text-[10px] flex items-center gap-1.5">
                  Warp Spacetime Sandbox <ArrowRight size={10} />
                </button>
              </div>
            </div>

          </div>

        </div>


        {/* DETAILED SKILLS GRID CHIPS */}
        <div className="pt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Academic Skill column */}
          <div className="space-y-6">
            <h3 className="text-base font-bold text-white border-l-4 border-[#F5C518] pl-3.5 uppercase tracking-wide font-mono text-xs">
              Academic Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {['Calculus I-II', 'Thermodynamics', 'Astrophysics', 'Sanskrit Lexicon', 'Euclidean Spaces', 'General Mechanics'].map((skill) => (
                <span key={skill} className="flex items-center gap-1.5 px-3 py-1.5 bg-[#111827] text-xs font-semibold text-slate-300 rounded-full border border-brand-border">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F5C518]"></span>
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Technical coding Skill column */}
          <div className="space-y-6">
            <h3 className="text-base font-bold text-white border-l-4 border-brand-blue pl-3.5 uppercase tracking-wide font-mono text-xs">
              Technical Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {['Python Dev', 'JavaScript', 'React UI', 'Tailwind CSS', 'Arduino IDE', 'SQLite DB', 'Git / GitHub', 'C++ Language'].map((skill) => (
                <span key={skill} className="flex items-center gap-1.5 px-3 py-1.5 bg-[#111827] text-xs font-semibold text-slate-300 rounded-full border border-brand-border">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0566D9]"></span>
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Soft Skill column */}
          <div className="space-y-6">
            <h3 className="text-base font-bold text-white border-l-4 border-slate-500 pl-3.5 uppercase tracking-wide font-mono text-xs">
              Soft Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {['Public Speaking', 'Team Leadership', 'Strategic Planning', 'Class Scheduling', 'Curriculum Tutoring', 'Problem Solving'].map((skill) => (
                <span key={skill} className="flex items-center gap-1.5 px-3 py-1.5 bg-[#111827] text-xs font-semibold text-slate-300 rounded-full border border-brand-border">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#94A3B8]"></span>
                  {skill}
                </span>
              ))}
            </div>
          </div>

        </div>


        {/* BLOG GRID BLOCK REWRITTEN */}
        <div className="pt-24">
          <div className="bg-[#111827] p-8 md:p-12 rounded-2xl border border-brand-border">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-6 mb-12">
              <div>
                <h3 className="font-display text-2xl font-extrabold text-white tracking-tight">
                  Latest from the Blog
                </h3>
                <p className="text-[#94A3B8] text-xs mt-1">Explanatory research studies and reflections drafted by Aarav.</p>
              </div>
              <button 
                type="button" 
                onClick={() => setSelectedBlog(BLOGS[0])}
                className="text-[#F5C518] font-bold text-xs flex items-center gap-1 hover:underline cursor-pointer"
              >
                Launch Custom Reader <ExternalLink size={12} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {BLOGS.map((blog) => (
                <div 
                  key={blog.id} 
                  onClick={() => setSelectedBlog(blog)}
                  className="space-y-3.5 group cursor-pointer"
                >
                  <div className="overflow-hidden rounded-xl h-44 border border-brand-border relative">
                    <img 
                      src={blog.image} 
                      alt={blog.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-2 left-2 px-2 py-0.5 bg-black/70 rounded font-mono text-[9px] text-[#F5C518]">
                      {blog.readTime}
                    </div>
                  </div>
                  <h4 className="text-sm font-bold text-white group-hover:text-[#F5C518] transition-colors leading-snug">
                    {blog.title}
                  </h4>
                  <p className="text-[11px] text-[#94A3B8] leading-relaxed">
                    {blog.summary}
                  </p>
                  <button type="button" className="text-[#0566D9] text-[11px] font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Read Post →
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

      </section>


      {/* SECTION 5: CERTIFICATES + REVIEWS + CONTACT FORM */}
      <section id="credentials" className="py-24 bg-[#0A0E1A] border-t border-[#1E293B]">
        <div className="max-w-7xl mx-auto px-6 md:px-20">
          
          <div className="text-center space-y-4 max-w-xl mx-auto mb-16">
            <h2 className="font-display text-3xl font-extrabold text-white tracking-tight">
              Credentials &amp; Certificates
            </h2>
            <p className="text-[#94A3B8] text-xs">Verifiable certificates demonstrating active skill benchmarking.</p>
            
            {/* Dynamic filter buttons */}
            <div className="flex justify-center gap-1 pt-4 overflow-x-auto pb-2 border-b border-[#1E293B]">
              <button 
                type="button" 
                onClick={() => setActiveTab('all')}
                className={`px-4 py-1.5 font-bold transition-all whitespace-nowrap text-xs border-r border-[#1E293B] cursor-pointer ${
                  activeTab === 'all' 
                    ? 'text-[#F5C518] border-b-2 border-b-[#F5C518]' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                All
              </button>
              <button 
                type="button" 
                onClick={() => setActiveTab('academic')}
                className={`px-4 py-1.5 font-bold transition-all whitespace-nowrap text-xs border-r border-[#1E293B] cursor-pointer ${
                  activeTab === 'academic' 
                    ? 'text-[#F5C518] border-b-2 border-b-[#F5C518]' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Academic
              </button>
              <button 
                type="button" 
                onClick={() => setActiveTab('competition')}
                className={`px-4 py-1.5 font-bold transition-all whitespace-nowrap text-xs border-r border-[#1E293B] cursor-pointer ${
                  activeTab === 'competition' 
                    ? 'text-[#F5C518] border-b-2 border-b-[#F5C518]' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Competition
              </button>
              <button 
                type="button" 
                onClick={() => setActiveTab('participation')}
                className={`px-4 py-1.5 font-bold transition-all whitespace-nowrap text-xs cursor-pointer ${
                  activeTab === 'participation' 
                    ? 'text-[#F5C518] border-b-2 border-b-[#F5C518]' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Participation
              </button>
            </div>
          </div>

          {/* Grid Layout mimicking aesthetics of masonry-grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-24">
            {filteredCerts.map((cert) => (
              <div 
                key={cert.id} 
                onClick={() => setSelectedCert(cert)}
                className="bg-[#111827] rounded-xl overflow-hidden border border-[#1E293B] hover:border-[#F5C518] group cursor-pointer transition-all hover:-translate-y-1 block shadow-sm flex flex-col"
              >
                <div className="h-44 overflow-hidden relative border-b border-brand-border">
                  <img 
                    alt={cert.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    src={cert.image}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-2 right-2 px-2 py-0.5 bg-[#0566D9] text-white text-[9px] font-mono font-bold rounded">
                    {cert.date}
                  </div>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                  <h4 className="text-xs font-bold text-white tracking-tight leading-snug group-hover:text-[#F5C518]">
                    {cert.title}
                  </h4>
                  <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono">
                    <span>{cert.issuer.slice(0, 20)}</span>
                    <span className="text-[#0566D9] font-bold">Inspect →</span>
                  </div>
                </div>
              </div>
            ))}
          </div>


          {/* TESTIMONIAL CAROUSEL CONTAINER */}
          <div className="bg-[#111827] p-8 md:p-12 rounded-2xl border border-brand-border grid grid-cols-1 lg:grid-cols-3 gap-8 items-center mb-24">
            <div className="space-y-4">
              <span className="text-[10px] font-mono text-[#F5C518] tracking-widest block uppercase font-bold">REPUTED INSIGHTS</span>
              <h3 className="font-display text-2xl font-extrabold text-white tracking-tight">Mentorship Feedback</h3>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Direct commendations from Sunrise School academic leaders and computer science advisors.
              </p>
              
              <div className="flex gap-2 pt-2">
                <button 
                  type="button"
                  onClick={prevTestimonial}
                  className="p-2 bg-[#1E293B] hover:bg-[#F5C518] hover:text-black rounded-lg transition-all border border-brand-border"
                  aria-label="Previous Review"
                >
                  <ChevronLeft size={14} />
                </button>
                <button 
                  type="button"
                  onClick={nextTestimonial}
                  className="p-2 bg-[#1E293B] hover:bg-[#F5C518] hover:text-black rounded-lg transition-all border border-brand-border"
                  aria-label="Next Review"
                >
                  <ChevronRight size={14} />
                </button>
                
                <button 
                  type="button"
                  onClick={() => setShowAddReview(!showAddReview)}
                  className="px-3.5 py-1.5 bg-[#0566D9] text-white hover:brightness-110 rounded-lg text-xs font-bold transition-all"
                >
                  {showAddReview ? 'Cancel Input' : 'Add Guest Review'}
                </button>
              </div>
            </div>

            {/* Testimonial Active Display Card */}
            <div className="lg:col-span-2 relative min-h-[170px] flex items-center">
              
              {showAddReview ? (
                /* Interactive custom review input */
                <form onSubmit={handleCreateReview} className="w-full bg-[#0A0E1A] p-5 rounded-xl border border-brand-border space-y-3 text-xs">
                  <div className="text-slate-400 font-mono text-[10px] mb-1">ADD PUBLIC ENDORSEMENT:</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input 
                      type="text" 
                      placeholder="Your Full Name"
                      value={reviewName}
                      onChange={(e) => setReviewName(e.target.value)}
                      required
                      className="w-full bg-[#111827] border border-brand-border px-3 py-2 rounded text-xs text-white"
                    />
                    <input 
                      type="text" 
                      placeholder="Your Title/School Affiliation"
                      value={reviewRole}
                      onChange={(e) => setReviewRole(e.target.value)}
                      required
                      className="w-full bg-[#111827] border border-brand-border px-3 py-2 rounded text-xs text-white"
                    />
                  </div>
                  <textarea 
                    placeholder="Provide your feedback regarding Aarav's academic rigor or software work..."
                    value={reviewQuote}
                    onChange={(e) => setReviewQuote(e.target.value)}
                    required
                    rows={2}
                    className="w-full bg-[#111827] border border-brand-border px-3 py-2 rounded text-xs text-white resize-none"
                  />
                  {reviewSuccess && (
                    <div className="text-emerald-400 font-bold text-[10px]">Verification submitted! Syncing locally...</div>
                  )}
                  <button 
                    type="submit" 
                    className="py-1.5 px-4 bg-primary-container text-on-primary-container font-black rounded text-[11px] hover:brightness-110"
                  >
                    Post Review Node
                  </button>
                </form>
              ) : (
                /* Primary slider list */
                <div className="w-full bg-[#0A0E1A] p-6.5 rounded-xl border border-[#1E293B] relative group">
                  <span className="text-5xl font-serif text-brand-blue/35 absolute top-1 right-3 select-none">“</span>
                  
                  <div className="space-y-4">
                    <p className="text-xs sm:text-sm text-slate-300 italic leading-relaxed">
                      "{testimonials[testiIndex]?.quote}"
                    </p>
                    
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs select-none ${
                        testimonials[testiIndex]?.colorTheme === 'blue' 
                          ? 'bg-[#0566D9] text-white' 
                          : 'bg-primary-container text-on-primary-container'
                      }`}>
                        {testimonials[testiIndex]?.initials}
                      </div>
                      
                      <div>
                        <h4 className="font-bold text-xs sm:text-sm text-white">{testimonials[testiIndex]?.author}</h4>
                        <p className="text-[10px] text-slate-400 font-mono mt-0.5">{testimonials[testiIndex]?.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
            </div>
          </div>


          {/* CONTACT FORM BLOCK */}
          <div id="contact" className="max-w-2xl mx-auto space-y-12">
            <div className="text-center space-y-3">
              <h2 className="font-display text-3xl font-extrabold text-white tracking-tight">
                Let's Connect
              </h2>
              <p className="text-[#94A3B8] text-xs max-w-md mx-auto">
                I am always open to discussing tech projects, aerospace initiatives, geometric algorithms, or general mentoring.
              </p>
            </div>

            <form onSubmit={handleSendMessage} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input 
                  type="text" 
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="Your Name" 
                  required
                  className="w-full bg-[#111827] border border-[#1E293B] focus:border-[#0566D9] focus:ring-1 focus:ring-[#0566D9] rounded-xl px-5 py-3.5 text-white text-xs outline-none transition-all placeholder-slate-500 font-sans"
                />
                
                <input 
                  type="email" 
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="Email Address" 
                  required
                  className="w-full bg-[#111827] border border-[#1E293B] focus:border-[#0566D9] focus:ring-1 focus:ring-[#0566D9] rounded-xl px-5 py-3.5 text-white text-xs outline-none transition-all placeholder-slate-500 font-sans"
                />
              </div>

              <input 
                type="text" 
                value={subjectInput}
                onChange={(e) => setSubjectInput(e.target.value)}
                placeholder="Subject" 
                className="w-full bg-[#111827] border border-[#1E293B] focus:border-[#0566D9] focus:ring-1 focus:ring-[#0566D9] rounded-xl px-5 py-3.5 text-white text-xs outline-none transition-all placeholder-slate-500 font-sans"
              />

              <textarea 
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                placeholder="Your Message..." 
                required
                rows={5}
                className="w-full bg-[#111827] border border-[#1E293B] focus:border-[#0566D9] focus:ring-1 focus:ring-[#0566D9] rounded-xl px-5 py-3.5 text-white text-xs outline-none transition-all placeholder-slate-500 resize-none font-sans leading-relaxed"
              ></textarea>

              {formSuccess && (
                <div className="p-4 bg-emerald-900/20 border border-emerald-500/50 rounded-xl text-emerald-400 text-xs font-semibold leading-relaxed flex items-center gap-2">
                  <Check size={16} />
                  Message sent successfully! Your message was synchronized to the LocalStorage inbox.
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-2 justify-between items-center pt-2">
                <button 
                  type="submit" 
                  className="w-full sm:w-auto px-10 py-3.5 bg-primary-container text-on-primary-container font-bold text-sm rounded-xl hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Send size={14} />
                  Send Message
                </button>

                <button 
                  type="button"
                  onClick={() => setShowInbox(!showInbox)}
                  className="px-4 py-2 border border-brand-border hover:bg-brand-border rounded-lg text-xs text-slate-400 transition-all font-mono"
                >
                  {showInbox ? 'Hide Outbox' : `View Local Outbox (${sentMessages.length})`}
                </button>
              </div>
            </form>

            {/* Display local sent messages as feedback */}
            {showInbox && (
              <div className="bg-[#111827] p-5 rounded-xl border border-brand-border space-y-4 font-mono text-xs text-left">
                <div className="flex justify-between items-center text-slate-500 border-b border-brand-border pb-2 text-[10px]">
                  <span>OUTBOX MESSAGES (VOLATILE LOCAL_STORAGE)</span>
                  <button type="button" onClick={clearInbox} className="text-red-400 hover:underline">
                    Wipe Logs
                  </button>
                </div>
                {sentMessages.length === 0 ? (
                  <p className="text-center text-slate-600 italic py-4">No outbound transmissions logged yet.</p>
                ) : (
                  <div className="space-y-4 max-h-60 overflow-y-auto scrollbar-thin">
                    {sentMessages.map((msg, i) => (
                      <div key={i} className="p-3 bg-[#0A0E1A] rounded border border-brand-border space-y-1 text-[11px]">
                        <div className="flex justify-between text-[#F5C518] font-bold">
                          <span>{msg.name} ({msg.email})</span>
                          <span className="text-slate-500">{msg.date}</span>
                        </div>
                        <p className="text-white font-sans font-bold">{msg.subject}</p>
                        <p className="text-slate-400 font-sans leading-relaxed">{msg.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

        </div>
      </section>


      {/* FOOTER AREA */}
      <footer className="bg-[#0A0E1A] border-t border-[#1E293B] py-12">
        <div className="max-w-7xl mx-auto px-6 md:px-20 flex flex-col md:flex-row justify-between items-center gap-8 text-center sm:text-left">
          <div className="space-y-2">
            <div className="font-display text-xl font-extrabold text-[#F5C518]">
              Aarav.dev
            </div>
            <p className="text-slate-400 text-xs">
              © 2026 Aarav Sharma. Crafted with 100% precision and engineering modularity.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-8 justify-center text-xs text-slate-400">
            <a className="hover:text-[#F5C518] transition-colors" href="https://github.com/aaravsharma" target="_blank" rel="noreferrer">GitHub</a>
            <a className="hover:text-[#F5C518] transition-colors" href="https://linkedin.com/in/aarav-sharma" target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="hover:text-[#F5C518] transition-colors" href="https://twitter.com/aaravdev" target="_blank" rel="noreferrer">Twitter</a>
            <a className="hover:text-[#F5C518] transition-colors" href="mailto:aarav@sunrise.edu">Email Workspace</a>
          </div>
        </div>
      </footer>


      {/* --- REUSABLE DISPATCHED MODALS PANEL --- */}
      {selectedBlog && (
        <BlogModal blog={selectedBlog} onClose={() => setSelectedBlog(null)} />
      )}

      {selectedCert && (
        <CertificateModal certificate={selectedCert} onClose={() => setSelectedCert(null)} />
      )}

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}

      {activeAcademic && (
        <AcademicModal courseName={activeAcademic} onClose={() => setActiveAcademic(null)} />
      )}

      {showResumeModal && (
        /* PDF Printable format styled resume modal */
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
          <div className="bg-[#111827] border border-brand-border rounded-xl shadow-2xl p-6.5 max-w-xl w-full max-h-[85vh] overflow-y-auto font-sans leading-relaxed text-xs text-slate-300 space-y-4">
            <div className="flex justify-between items-center border-b border-brand-border pb-3">
              <div>
                <h3 className="font-display text-base font-extrabold text-[#F5C518] flex items-center gap-1.5">
                  <Notebook className="w-5 h-5 text-[#F5C518]" />
                  Aarav Sharma - Curriculum Vitae
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">Sunrise School student, New Delhi, India</p>
              </div>
              <button 
                type="button"
                onClick={() => setShowResumeModal(false)}
                className="p-1 text-slate-400 hover:text-white rounded border border-brand-border bg-[#0A0E1A]"
              >
                <X size={14} />
              </button>
            </div>

            {/* Resume Details block */}
            <div className="space-y-4">
              <div>
                <h4 className="font-mono text-[10px] text-brand-gold uppercase font-bold tracking-wider">Education</h4>
                <p className="font-bold text-white text-xs mt-1">Sunrise School, Delhi</p>
                <p className="text-[10px] text-slate-400">Class 8 Student, Academic aggregate: 92% (Top of grade)</p>
              </div>

              <div>
                <h4 className="font-mono text-[10px] text-brand-gold uppercase font-bold tracking-wider">Independent Projects</h4>
                <div className="space-y-2 mt-1 font-sans">
                  <p><strong>• Smart Hydroponics Regulator (IoT):</strong> Built soil moisture sensor telemetry feedback loops with React web console outputs.</p>
                  <p><strong>• AlgoViz System:</strong> Constructed sorting array column algorithms using React hooks interface displays.</p>
                  <p><strong>• Space-Time Warper:</strong> Calibrated HTML5 canvas physics rendering gravitational fields displacement grids.</p>
                </div>
              </div>

              <div>
                <h4 className="font-mono text-[10px] text-brand-gold uppercase font-bold tracking-wider">Technical Toolkit</h4>
                <p className="text-slate-300 mt-1">
                  Python Programming, Javascript, React Node, Tailwind UI Styles, Arduino IDE compilation, SQLite parameters, ESP32 board controllers.
                </p>
              </div>

              <div>
                <h4 className="font-mono text-[10px] text-brand-gold uppercase font-bold tracking-wider">Key Awards &amp; Badges</h4>
                <p className="text-slate-300 mt-1">
                  1st Rank Winner (National Science Olympiad), Silver Rank badge (Inter-School Code Hackathon), Bronze distinction paper (Annual Mathematics Symposium).
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#1E293B] flex gap-2">
              <button 
                type="button"
                onClick={() => window.print()}
                className="py-2 px-4 bg-brand-blue hover:brightness-110 text-white rounded font-bold text-center flex-1 flex items-center justify-center gap-1.5"
              >
                <Download size={12} />
                Send to Printer
              </button>
              <button 
                type="button"
                onClick={() => setShowResumeModal(false)}
                className="py-2 px-4 bg-[#1E293B] text-slate-400 hover:text-white rounded font-bold border border-brand-border flex-1"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
