import React, { useState } from 'react';
import { 
  Search, Plus, Bell, MoreHorizontal, LayoutDashboard, 
  Users, UserPlus, Settings, ChevronRight, ArrowRight,
  Edit2, Trash2, GripVertical, CheckCircle, Clock,
  Briefcase, Code, GraduationCap, Sparkles, User
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Sub-components for Precision Scaling ---
const AvatarCluster = ({ avatars, extra }) => (
  <div className="avatar-cluster">
    {avatars.map((ava, i) => (
      <img key={i} src={ava} alt="ava" style={{ zIndex: 10 - i }} />
    ))}
    {extra && <div className="more">+{extra}</div>}
  </div>
);

const TagGroup = ({ tags }) => (
  <div className="r-card-header">
    {tags.map((t, i) => (
      <span key={i} className="r-tag">{t}</span>
    ))}
  </div>
);

// --- Main Components ---
export default function App() {
  const [activeNav, setActiveNav] = useState('Candidates');

  return (
    <div className="app-container">
      {/* Sidebar - Precision Mode */}
      <aside className="sidebar">
        <div className="sidebar-logo">
           <div className="w-8 h-8 p-1 bg-black rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 border-2 border-white rounded-sm rotate-45" />
           </div>
           <span>Rounds</span>
        </div>

        <nav>
          <div className={`nav-item ${activeNav === 'Dashboard' ? 'active' : ''}`} onClick={() => setActiveNav('Dashboard')}>
            <LayoutDashboard size={20} /> Dashboard
          </div>
          <div className={`nav-item ${activeNav === 'Interviews' ? 'active' : ''}`} onClick={() => setActiveNav('Interviews')}>
            <Users size={20} /> Interviews
          </div>
          <div className={`nav-item ${activeNav === 'Candidates' ? 'active' : ''}`} onClick={() => setActiveNav('Candidates')}>
            <UserPlus size={20} /> Candidates
          </div>
          <div className={`nav-item ${activeNav === 'Settings' ? 'active' : ''}`} onClick={() => setActiveNav('Settings')}>
            <Settings size={20} /> Settings
          </div>
        </nav>

        <div className="mt-8 px-4">
          <div className="flex justify-between items-center text-[10px] font-black tracking-widest text-slate-400 mb-6 uppercase">
            Departments <Plus size={14} />
          </div>
          <div className="space-y-4">
             <div className="flex items-center gap-3 text-xs font-bold text-slate-700">
                <div className="w-2.5 h-2.5 bg-indigo-500 rounded-sm" /> Design Department
             </div>
             <div className="flex items-center gap-3 text-xs font-bold text-slate-700">
                <div className="w-2.5 h-2.5 bg-orange-500 rounded-sm" /> Engineering Department
             </div>
          </div>
        </div>

        <div className="sidebar-pro-card mt-auto">
           <Sparkles size={16} className="text-primary mb-3" />
           <h4>You're now in PRO mode!</h4>
           <p>Enjoy advanced features, extended limits, and priority tools.</p>
           <div className="flex items-center gap-2 bg-white/70 p-2.5 rounded-xl border border-white mb-4">
              <span className="text-[10px] font-black bg-black text-white px-1.5 py-0.5 rounded">PRO</span>
              <span className="text-[10px] font-bold">Discount - 50%</span>
           </div>
           <button className="w-full py-3 bg-black text-white text-[10px] font-black rounded-xl hover:bg-zinc-800 transition-all">Explore PRO tools</button>
        </div>

        <div className="mt-8 flex items-center justify-between p-1">
           <div className="flex items-center gap-3">
              <img src="https://ui-avatars.com/api/?name=Ashley+Curtin&background=a37376&color=fff" className="w-10 h-10 rounded-xl" alt="Ashley" />
              <div>
                 <p className="text-xs font-black">Ashley Curtin</p>
                 <p className="text-[10px] text-slate-400 font-bold">ashleycurtin@gmail.com</p>
              </div>
           </div>
           <ArrowRight size={16} className="text-slate-200" />
        </div>
      </aside>

      {/* Main Container */}
      <main className="main-content">
        <header className="top-navbar">
           <div className="top-nav-left">
              <button className="btn-ghost shadow-sm"><Search size={18} className="text-slate-400" /> Search</button>
              <button className="btn-ghost shadow-sm"><UserPlus size={18} className="text-slate-400" /> Add person</button>
              <button className="btn-ghost shadow-sm border-primary/20"><Bell size={18} className="text-primary" /> Notifications</button>
              <button className="btn-ghost shadow-sm"><MoreHorizontal size={18} className="text-slate-400" /></button>
           </div>
           <div className="flex items-center gap-6">
              <span className="text-xs font-bold text-slate-500 flex items-center gap-1">En <ChevronRight size={14} className="rotate-90 opacity-40"/></span>
              <span className="text-xs font-bold text-slate-500 flex items-center gap-2 px-3 py-2 bg-white rounded-xl shadow-sm border border-slate-50">
                 <Clock size={16} className="text-slate-300" /> November 17, 2025
              </span>
              <button className="py-3 px-6 bg-black text-white text-xs font-black rounded-xl flex items-center gap-2">Create <ArrowRight size={16} /></button>
           </div>
        </header>

        <section className="content-grid flex-1 overflow-hidden">
          <div className="scrollable-area pr-4">
             <nav className="flex items-center gap-2 text-xs font-bold text-slate-400 mb-2">
                Candidates <ChevronRight size={12} className="opacity-40" /> Junior FrontEnd Developer <ChevronRight size={12} className="opacity-40" /> Round 3
             </nav>
             <div className="flex justify-between items-center mb-8">
                <div>
                   <GraduationCap size={32} className="text-primary mb-2" />
                   <h1 className="text-4xl font-black">Round</h1>
                </div>
                <div className="flex gap-2">
                   <button className="btn-ghost p-2 px-4 shadow-sm">All Departments <ChevronRight size={14} className="rotate-90" /></button>
                   <button className="btn-ghost p-2 px-4 shadow-sm"><ArrowRight size={14} className="-rotate-45" /> Export</button>
                   <button className="btn-ghost p-2 px-4 shadow-sm"><Settings size={14} /> Filter</button>
                </div>
             </div>

             <div className="round-card-group">
                <div className="r-card shadow-sm hover:border-primary/30 transition-all transition-transform">
                   <TagGroup tags={['June 12 - June 15', '10 candidates', 'Completed']} />
                   <h2 className="text-xl font-black mb-1">Round 1</h2>
                   <p className="text-xs font-bold text-slate-400 mb-4">Initial Review</p>
                   <div className="flex justify-between items-center mt-6">
                      <AvatarCluster avatars={[
                        'https://i.pravatar.cc/150?u=a1',
                        'https://i.pravatar.cc/150?u=a2',
                        'https://i.pravatar.cc/150?u=a3'
                      ]} extra={5} />
                      <button className="py-2.5 px-4 bg-black text-white text-[10px] font-black rounded-xl">View candidates <ArrowRight size={14} className="inline ml-1" /></button>
                   </div>
                </div>
                <div className="r-card shadow-sm hover:border-primary/30 transition-all transition-transform">
                   <TagGroup tags={['June 12 - June 15', '10 candidates', 'In progress']} />
                   <h2 className="text-xl font-black mb-1">Round 2</h2>
                   <p className="text-xs font-bold text-slate-400 mb-4">Initial Review</p>
                   <div className="flex justify-between items-center mt-6">
                      <AvatarCluster avatars={[
                        'https://i.pravatar.cc/150?u=b1',
                        'https://i.pravatar.cc/150?u=b2',
                        'https://i.pravatar.cc/150?u=b3'
                      ]} extra={3} />
                      <button className="py-2.5 px-4 bg-black text-white text-[10px] font-black rounded-xl">View candidates <ArrowRight size={14} className="inline ml-1" /></button>
                   </div>
                </div>
             </div>

             <div className="overview-section shadow-sm border border-slate-50">
                <div className="flex justify-between items-center mb-10">
                   <h2 className="text-2xl font-black">Interview Overview</h2>
                   <div className="flex gap-2">
                      <button className="p-3 bg-slate-50 rounded-2xl text-slate-400 hover:text-black shadow-sm"><Plus size={20} /></button>
                      <button className="p-3 bg-slate-50 rounded-2xl text-slate-400 hover:text-black shadow-sm"><MoreHorizontal size={20} /></button>
                   </div>
                </div>

                <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6">Previous Background</h4>
                
                <div className="q-card border border-slate-100">
                   <div className="q-number shadow-sm">1</div>
                   <div className="q-content">
                      <div className="flex justify-between items-start">
                         <div>
                            <h3 className="text-lg font-black mb-2">In what ways do JavaScript and jQuery vary?</h3>
                            <p className="text-[10px] font-bold text-slate-400">3m • 4 Questions</p>
                         </div>
                         <div className="flex gap-2">
                            <button className="p-2.5 bg-white rounded-xl text-slate-400 hover:text-primary shadow-sm"><Edit2 size={16} /></button>
                            <button className="p-2.5 bg-white rounded-xl text-slate-400 hover:text-red-500 shadow-sm"><Trash2 size={16} /></button>
                            <button className="p-2.5 bg-white rounded-xl text-slate-400"><GripVertical size={16} /></button>
                         </div>
                      </div>
                   </div>
                </div>

                <div className="q-card bg-white border-2 border-slate-50 p-10 pt-8 rounded-[36px]">
                   <div className="q-number bg-slate-100/50" style={{ left: '2.5rem', top: '2rem' }}>2</div>
                   <div className="q-content pl-16">
                      <h3 className="text-lg font-black mb-6">Editing</h3>
                      <div className="space-y-8">
                         <div>
                            <label className="text-[10px] font-black uppercase text-slate-400 mb-2 block tracking-widest">Prompt</label>
                            <input type="text" defaultValue="How are JavaScript and jQuery different?" className="w-full bg-slate-50 border-none p-4 rounded-xl text-sm font-bold outline-none" />
                         </div>
                         <div className="grid grid-cols-3 gap-6">
                            <div>
                               <label className="text-[10px] font-black uppercase text-slate-400 mb-2 block tracking-widest">Competencias</label>
                               <div className="bg-slate-50 p-4 rounded-xl text-sm font-bold flex justify-between items-center cursor-pointer">Teambuilding <ChevronRight size={14} className="rotate-90 opacity-40"/></div>
                            </div>
                            <div>
                               <label className="text-[10px] font-black uppercase text-slate-400 mb-2 block tracking-widest">Time</label>
                               <div className="bg-slate-50 p-4 rounded-xl text-sm font-bold flex gap-2">10 <span className="opacity-40">min</span></div>
                            </div>
                            <div>
                               <label className="text-[10px] font-black uppercase text-slate-400 mb-2 block tracking-widest">Level</label>
                               <div className="bg-slate-50 p-4 rounded-xl text-sm font-bold flex justify-between items-center cursor-pointer text-slate-400">Pending <ChevronRight size={14} className="rotate-90 opacity-40"/></div>
                            </div>
                         </div>
                         
                         <div>
                            <label className="text-[10px] font-black uppercase text-slate-400 mb-2 block tracking-widest">Guidelines</label>
                            <div className="bg-slate-50 p-6 rounded-2xl">
                               <p className="text-xs font-black mb-4">Some of the key features of design are:</p>
                               <ul className="text-[10px] text-slate-500 space-y-2 font-bold list-disc pl-4">
                                  <li>A line is a visual trace created by any writing tool or the meeting point of two shapes</li>
                                  <li>Size refers to how much visual space one element occupies compared to another</li>
                               </ul>
                            </div>
                         </div>

                         <div className="flex gap-4">
                            <button className="flex-1 py-4 bg-slate-50 rounded-2xl text-xs font-bold hover:bg-slate-100 transition-all">Insert From Library</button>
                            <button className="flex-1 py-4 bg-primary text-white rounded-2xl text-xs font-bold hover:opacity-90 transition-all shadow-xl shadow-primary/20">Create New Prompt</button>
                         </div>
                      </div>
                   </div>
                </div>
             </div>
          </div>

          <aside className="right-panel">
             <div className="side-card">
                <div className="space-y-4">
                   <div className="notif-item">
                      <div className="notif-icon shadow-sm"><Sparkles size={18} className="text-primary"/></div>
                      <div>
                         <p className="text-[11px] font-black mb-0.5">PRO mode activated</p>
                         <p className="text-[9px] text-slate-400 font-bold">All premium features are now availa...</p>
                      </div>
                   </div>
                   <div className="notif-item">
                      <div className="notif-icon shadow-sm"><UserPlus size={18} className="text-primary"/></div>
                      <div>
                         <p className="text-[11px] font-black mb-0.5">New candidate added</p>
                         <p className="text-[9px] text-slate-400 font-bold">Alex Johnson has entered the Tec...</p>
                      </div>
                   </div>
                   <div className="notif-item">
                      <div className="notif-icon shadow-sm"><Clock size={18} className="text-primary"/></div>
                      <div>
                         <p className="text-[11px] font-black mb-0.5">Phase deadline soon</p>
                         <p className="text-[9px] text-slate-400 font-bold">Initial ReviPhase 3 ends in 2 days....</p>
                      </div>
                   </div>
                </div>
                <button className="w-full mt-4 py-3 bg-black text-white text-[10px] font-black rounded-xl">See all notifications <ArrowRight size={14} className="inline ml-1" /></button>
                <div className="mt-4 flex justify-center"><button className="text-[10px] font-bold text-slate-400 flex items-center gap-1"><Settings size={14} /> Notes</button></div>
             </div>

             <div className="side-card">
                <div className="flex justify-between items-center mb-4">
                   <h4 className="text-sm font-black">Assigned Interviewers</h4>
                   <ArrowRight size={16} className="-rotate-45 text-slate-300" />
                </div>
                <p className="text-[9px] font-bold text-slate-400 mb-6 uppercase tracking-wider">Interview Panel for This Position</p>
                <div className="avatar-cluster">
                   <img src="https://i.pravatar.cc/150?u=c1" alt="c" />
                   <img src="https://i.pravatar.cc/150?u=c2" alt="c" />
                   <img src="https://i.pravatar.cc/150?u=c3" alt="c" />
                   <img src="https://i.pravatar.cc/150?u=c4" alt="c" />
                   <div className="more">+5</div>
                </div>
             </div>

             <div className="side-card">
                <div className="flex justify-between items-center mb-6">
                   <h4 className="text-sm font-black">Sections</h4>
                   <button className="px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-xl text-[9px] font-black uppercase text-slate-500 hover:bg-slate-100 transition-all">+ Add Section</button>
                </div>
                <div className="space-y-5">
                   {[
                      { name: 'Introductin', time: '5m', qs: '7 Questions' },
                      { name: 'Portfolio Review', time: '4m', qs: '4 Questions' },
                      { name: 'Background Check', time: '6m', qs: '5 Questions' },
                      { name: 'Skill Assessment', time: '30m', qs: '7 Questions' },
                   ].map((s, i) => (
                      <div key={i} className="flex items-center justify-between group cursor-pointer">
                         <div>
                            <p className="text-[11px] font-black mb-0.5 group-hover:text-primary transition-colors">{s.name}</p>
                            <p className="text-[9px] text-slate-400 font-bold">{s.time} • {s.qs}</p>
                         </div>
                         <GripVertical size={16} className="text-slate-300 pointer-events-none group-hover:block hidden" />
                      </div>
                   ))}
                </div>
             </div>
          </aside>
        </section>
      </main>
    </div>
  );
}
