import React from 'react';
import { X, Calendar, User, Eye, Award, ExternalLink, BookmarkCheck, BookOpenText } from 'lucide-react';
import { Project, Blog, Certificate } from '../types';
import { ProjectSimulator } from './ProjectSimulator';

interface BlogModalProps {
  blog: Blog;
  onClose: () => void;
}

export function BlogModal({ blog, onClose }: BlogModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm transition-opacity">
      <div className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto bg-brand-card border border-brand-border rounded-2xl shadow-2xl flex flex-col scrollbar-thin">
        {/* Banner image of the blog */}
        <div className="relative h-48 md:h-64 overflow-hidden rounded-t-2xl">
          <img 
            src={blog.image} 
            alt={blog.title} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-card to-transparent"></div>
          
          {/* Close button with subtle outline */}
          <button 
            type="button" 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-black/90 transition-all border border-white/10 active:scale-95"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        {/* Blog header outline */}
        <div className="p-6 md:p-8 space-y-4">
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-brand-gold">
            <span className="px-2.5 py-1 bg-[#1E293B] rounded-full uppercase tracking-wider">{blog.category}</span>
            <div className="flex items-center gap-1 text-slate-400">
              <Calendar size={12} />
              <span>{blog.date}</span>
            </div>
            <span className="text-slate-500">•</span>
            <span className="text-slate-400">{blog.readTime}</span>
          </div>

          <h2 className="font-display text-2xl md:text-3xl font-extrabold text-white leading-tight">
            {blog.title}
          </h2>

          <p className="text-slate-300 italic font-sans border-l-4 border-brand-blue pl-4 py-1">
            {blog.summary}
          </p>

          <hr className="border-brand-border" />

          {/* Render markdown content with pristine typography */}
          <div className="space-y-4 text-slate-300 leading-relaxed font-sans text-sm md:text-base">
            {blog.content.split('\n\n').map((block, idx) => {
              // Handle custom titles
              if (block.startsWith('### ')) {
                return (
                  <h3 key={idx} className="font-display text-lg font-bold text-white pt-2">
                    {block.replace('### ', '')}
                  </h3>
                );
              }
              // Handle algebraic tables or values
              if (block.startsWith('|')) {
                const rows = block.split('\n');
                return (
                  <div key={idx} className="overflow-x-auto my-4">
                    <table className="w-full text-xs font-mono border-collapse border border-brand-border bg-black/20 text-slate-300">
                      <tbody>
                        {rows.map((row, rIdx) => {
                          const cols = row.split('|').filter(c => c.trim() !== '');
                          const isHeader = rIdx === 0;
                          return (
                            <tr key={rIdx} className={isHeader ? 'bg-[#1E293B] border-b border-brand-border' : 'border-b border-brand-border/40'}>
                              {cols.map((col, colIdx) => (
                                <td key={colIdx} className="px-3 py-2 border-r border-brand-border text-left">
                                  {col.trim()}
                                </td>
                              ))}
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                );
              }
              // Handle lists
              if (block.startsWith('- ') || block.startsWith('1. ') || block.startsWith('2. ') || block.startsWith('3. ')) {
                return (
                  <ul key={idx} className="list-disc pl-5 space-y-1 text-slate-300">
                    {block.split('\n').map((li, lIdx) => (
                      <li key={lIdx}>
                        {li.replace(/^(\-\s|\d\.\s)/, '')}
                      </li>
                    ))}
                  </ul>
                );
              }
              // Handle python code snippets
              if (block.startsWith('```python')) {
                const codeString = block.replace('```python\n', '').replace('```', '');
                return (
                  <pre key={idx} className="bg-black/50 p-4 rounded-xl border border-brand-border overflow-x-auto font-mono text-xs text-brand-gold">
                    <code>{codeString}</code>
                  </pre>
                );
              }

              return <p key={idx}>{block}</p>;
            })}
          </div>
        </div>

        {/* Footer info and signoff */}
        <div className="p-4 bg-brand-bg/60 border-t border-brand-border flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-brand-blue flex items-center justify-center text-white font-bold text-[10px]">AS</span>
            <span>Aarav Sharma</span>
          </div>
          <button 
            type="button" 
            onClick={onClose}
            className="px-4 py-1.5 bg-[#1E293B] text-white hover:bg-brand-border rounded-lg font-bold border border-brand-border transition-all active:scale-95"
          >
            Close Reader
          </button>
        </div>
      </div>
    </div>
  );
}

interface CertificateModalProps {
  certificate: Certificate;
  onClose: () => void;
}

export function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm transition-opacity">
      <div className="relative w-full max-w-2xl bg-brand-card border border-brand-border rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        
        {/* Certificate Display Screen */}
        <div className="relative bg-black p-4 flex justify-center items-center h-64 md:h-80 border-b border-brand-border">
          <img 
            src={certificate.image} 
            alt={certificate.title} 
            className="max-w-full max-h-full object-contain rounded border border-white/10 shadow-lg"
            referrerPolicy="no-referrer"
          />
          <button 
            type="button" 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/70 text-white hover:bg-black border border-white/10"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        {/* Certificate Metadata fields */}
        <div className="p-6 space-y-4">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-brand-gold bg-brand-gold/10 px-2 py-0.5 rounded">
                Verified Credential
              </span>
              <h2 className="font-display text-xl md:text-2xl font-bold text-white mt-1.5">
                {certificate.title}
              </h2>
            </div>
            <span className="font-mono text-xs text-slate-400">{certificate.date}</span>
          </div>

          <div className="grid grid-cols-2 gap-4 bg-brand-bg/50 p-3 rounded-lg border border-brand-border text-xs">
            <div>
              <p className="text-slate-500 font-mono">ISSUED BY:</p>
              <p className="font-bold text-white mt-0.5">{certificate.issuer}</p>
            </div>
            <div>
              <p className="text-slate-500 font-mono">CREDENTIAL REFF_ID:</p>
              <p className="font-mono font-bold text-brand-blue mt-0.5">{certificate.certId}</p>
            </div>
          </div>

          <p className="text-slate-300 font-sans text-sm leading-relaxed">
            {certificate.description}
          </p>

          <hr className="border-brand-border" />

          {/* Actions */}
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-400 font-mono flex items-center gap-1.5">
              <Award className="w-4 h-4 text-brand-gold" />
              Verified Competency Standard
            </span>
            <button 
              type="button"
              onClick={onClose}
              className="py-2 px-5 bg-primary-container text-on-primary-container font-bold rounded-lg hover:brightness-110 transition-all active:scale-95"
            >
              Done
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-brand-card border border-brand-border rounded-2xl shadow-2xl flex flex-col md:flex-row max-h-[90vh] md:max-h-none overflow-hidden my-auto">
        
        {/* Left column: Technical Project Writeup */}
        <div className="flex-1 p-6 md:p-8 overflow-y-auto md:max-h-[85vh] space-y-5 scrollbar-thin">
          <div className="flex justify-between items-center">
            <span className="text-xs font-mono text-brand-gold bg-[#1E293B] px-3 py-1 rounded-full uppercase tracking-wider">
              {project.category}
            </span>
            <span className="text-xs text-slate-400 font-mono">FEATURED PROJECT</span>
          </div>

          <h2 className="font-display text-2xl md:text-3xl font-extrabold text-white leading-tight">
            {project.title}
          </h2>

          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span key={tag} className="px-2 py-0.5 bg-[#1E293B] text-slate-300 border border-brand-border rounded text-[10px] font-mono">
                #{tag}
              </span>
            ))}
          </div>

          <hr className="border-brand-border" />

          <p className="text-slate-300 font-sans text-sm md:text-base leading-relaxed">
            {project.longDescription}
          </p>

          <div className="bg-black/30 p-4 rounded-xl border border-brand-border">
            <h4 className="text-white text-xs font-mono font-bold uppercase mb-2 flex items-center gap-1">
              <BookmarkCheck className="w-4 h-4 text-brand-gold" />
              Sourced Competencies
            </h4>
            <div className="space-y-1.5 font-sans text-xs text-slate-300">
              <p>• Engineered responsive UI states with robust React state management.</p>
              <p>• Calibrated mechanical telemetry data lines with local device simulations.</p>
              <p>• Practiced structural modular physics calculations using standard gravity laws.</p>
            </div>
          </div>
        </div>

        {/* Right column: LIVE PLAYABLE SIMULATOR GRID */}
        <div className="w-full md:w-[45%] bg-[#0A0F1D] p-6 border-t md:border-t-0 md:border-l border-brand-border flex flex-col justify-between md:max-h-[85vh]">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-display text-sm font-bold text-white flex items-center gap-1.5">
                <BookOpenText className="w-4 h-4 text-brand-blue" />
                Live Core Simulation
              </h3>
              <button 
                type="button" 
                onClick={onClose}
                className="p-1 rounded-full bg-brand-border text-white hover:bg-slate-700 md:hidden"
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </div>

            <p className="text-[11px] text-slate-400">
              Interactive firmware node directly responsive inside this frame. Toggle variables to observe live mathematical distortion or algorithm logic step-by-step.
            </p>

            <ProjectSimulator type={project.simulatorType} />
          </div>

          <div className="mt-6 pt-4 border-t border-brand-border flex justify-end gap-2 text-xs">
            <button 
              type="button"
              onClick={onClose}
              className="py-2 px-4 bg-[#1E293B] text-white hover:bg-brand-border rounded-lg font-bold border border-brand-border transition-all active:scale-95 text-center flex-1 md:flex-none"
            >
              Close Drawer
            </button>
          </div>
        </div>

        {/* Global absolute close button for desktop */}
        <button 
          type="button" 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-black/60 hover:bg-black text-white border border-white/10 hidden md:block active:scale-95"
          aria-label="Close"
        >
          <X size={16} />
        </button>

      </div>
    </div>
  );
}

interface AcademicModalProps {
  courseName: 'math' | 'science' | 'cs';
  onClose: () => void;
}

export function AcademicModal({ courseName, onClose }: AcademicModalProps) {
  const getCourseData = () => {
    switch (courseName) {
      case 'math':
        return {
          title: 'Mathematics (Higher Level Grade 8)',
          grade: 'A+ (98% Class Rank 1)',
          teacher: 'Mr. Vivek Chhabra',
          topics: [
            'Algebraic Foundations: Factoring, linear functions, inequalities quadratic structures.',
            'Euclidian Geometry: Polyhedral projections, angles, rotational symmetries, Golden ratio calculations.',
            'Trigonometric Functions & Vectors: Sin/Cos coordinate tracing, velocity components.',
            'Introduction to Probability: Permutation counts and stochastic events.'
          ],
          projects: [
            {
              name: 'The Golden Ratio in Classical Monuments',
              desc: 'Investigated physical dimensions of classical ruins to mathematically prove golden partition alignments.'
            },
            {
              name: 'Gravity-Sling Paths Plotting',
              desc: 'Graphed secondary acceleration vectors of spacecraft utilizing planetary orbit trajectories.'
            }
          ]
        };
      case 'science':
        return {
          title: 'General Science & Applied Physics',
          grade: 'A (94% Top 2% in Grade)',
          teacher: 'Mrs. Anuradha Sen',
          topics: [
            'Mechanics & Light Waves: Reflection matrices, refraction indexing, basic fluid buoyancy equations.',
            'Thermo-Dynamics & Fuel Chemistry: Voluminous gas reactions, enthalpy, nuclear fission basics.',
            'Climate Science & Irrigation: Photovoltaic solar cell conversion factors, water conservation indicators.'
          ],
          projects: [
            {
              name: 'Solar Irrigation Flow Model',
              desc: 'Prototyped a light-dependent resistor tracking controller that maximizes solar extraction efficiency in greenhouses.'
            }
          ]
        };
      case 'cs':
        return {
          title: 'Computer Science & Software Engineering',
          grade: 'A+ (99% Perfect Lab Score)',
          teacher: 'Ms. Gurbani Kaur',
          topics: [
            'Procedural & OOP Foundations in Python: Modules, dictionaries, classes, and file serialization.',
            'Web Architecture Basics: HTML5 structures, Tailwind utility classes, DOM bindings with full state hooks.',
            'Micro-Controller Computing: Arduino pins, sensor polling frequencies, servo control, and Bluetooth arrays.'
          ],
          projects: [
            {
              name: 'Auto-RFID Attendance Device',
              desc: 'Constructed physical circuit using RC522 RFID reader communicating scanner signals over serial connection to Python parser.'
            }
          ]
        };
    }
  };

  const data = getCourseData();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm transition-opacity">
      <div className="relative w-full max-w-xl bg-brand-card border border-brand-border rounded-xl shadow-2xl flex flex-col overflow-hidden max-h-[85vh]">
        <div className="p-6 border-b border-brand-border flex justify-between items-center bg-[#0e1423]">
          <h3 className="font-display text-lg font-bold text-white flex items-center gap-1.5">
            <Eye className="w-5 h-5 text-brand-gold" />
            Curriculum Breakdown
          </h3>
          <button 
            type="button" 
            onClick={onClose}
            className="p-1.5 rounded-full bg-brand-border text-slate-400 hover:text-white transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4 font-sans text-sm">
          <div>
            <h4 className="font-display text-base font-bold text-white">{data.title}</h4>
            <div className="flex justify-between mt-1 text-xs text-slate-400 font-mono">
              <span>Grade: <strong className="text-brand-gold">{data.grade}</strong></span>
              <span>Instructor: <strong>{data.teacher}</strong></span>
            </div>
          </div>

          <hr className="border-brand-border" />

          {/* Topics covered */}
          <div>
            <p className="font-mono text-xs text-slate-500 uppercase mb-2">Primary Curriculum Units:</p>
            <ul className="space-y-1.5 text-slate-300">
              {data.topics.map((t, i) => (
                <li key={i} className="flex items-start gap-2 leading-relaxed">
                  <span className="text-brand-blue font-bold text-base mt-[-2px]">•</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Projects */}
          <div>
            <p className="font-mono text-xs text-slate-500 uppercase mb-2">Lab Projects & Research Work:</p>
            <div className="space-y-2">
              {data.projects.map((p, i) => (
                <div key={i} className="bg-brand-bg/50 p-2.5 rounded border border-brand-border text-xs leading-relaxed">
                  <p className="font-bold text-white flex items-center gap-1">
                    <BookmarkCheck className="w-4 h-4 text-brand-gold" />
                    {p.name}
                  </p>
                  <p className="text-slate-400 mt-1">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 bg-brand-bg/40 border-t border-brand-border flex justify-end">
          <button 
            type="button"
            onClick={onClose}
            className="py-1.5 px-4 bg-brand-blue text-white rounded font-bold hover:brightness-110 text-xs transition-all active:scale-95"
          >
            Acknowledge
          </button>
        </div>
      </div>
    </div>
  );
}
