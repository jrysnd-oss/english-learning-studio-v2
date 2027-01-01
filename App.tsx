import { useState } from 'react';
import {
  BookOpen, Brain, ChartNoAxesCombined, CircleHelp, Compass, FileText,
  GraduationCap, Headphones, Home, Layers3, Menu, Mic2, Search, Settings,
  Sparkles, Target, X, ChevronRight, Clock3, Flame, Play, Plus, Bookmark
} from 'lucide-react';

type Section = 'Home' | 'Knowledge Foundation' | 'Grammar' | 'Sentence Structures' | 'Question Structures' | 'Vocabulary' | 'Mind Maps' | 'Mandala Chart' | 'My Learning' | 'Smart Notes' | 'Practice & Tests' | 'Progress';

const nav: { label: Section; icon: typeof Home; group: string }[] = [
  { label: 'Home', icon: Home, group: 'STUDIO' },
  { label: 'My Learning', icon: GraduationCap, group: 'STUDIO' },
  { label: 'Knowledge Foundation', icon: Brain, group: 'KNOWLEDGE' },
  { label: 'Grammar', icon: BookOpen, group: 'KNOWLEDGE' },
  { label: 'Sentence Structures', icon: Layers3, group: 'KNOWLEDGE' },
  { label: 'Question Structures', icon: CircleHelp, group: 'KNOWLEDGE' },
  { label: 'Vocabulary', icon: Compass, group: 'KNOWLEDGE' },
  { label: 'Mind Maps', icon: Sparkles, group: 'KNOWLEDGE' },
  { label: 'Mandala Chart', icon: Target, group: 'KNOWLEDGE' },
  { label: 'Smart Notes', icon: FileText, group: 'TOOLS' },
  { label: 'Practice & Tests', icon: Headphones, group: 'TOOLS' },
  { label: 'Progress', icon: ChartNoAxesCombined, group: 'TOOLS' },
];

const modules = [
  { n: '01', title: 'Grammar Master Structure', desc: 'จัดหมวดหมู่ Grammar ตั้งแต่พื้นฐานจนถึงขั้นสูง', tag: 'Core knowledge', icon: BookOpen },
  { n: '02', title: 'Sentence Structure System', desc: 'เข้าใจองค์ประกอบและรูปแบบการสร้างประโยค', tag: 'Build sentences', icon: Layers3 },
  { n: '03', title: 'Question Structure System', desc: 'เรียนรู้การตั้งคำถามและรูปแบบคำถามที่ใช้จริง', tag: 'Ask naturally', icon: CircleHelp },
  { n: '04', title: 'Vocabulary Knowledge Base', desc: 'คำศัพท์ กลุ่มคำ Collocations และบริบทการใช้งาน', tag: 'Grow vocabulary', icon: Compass },
  { n: '05', title: 'Knowledge Visualization', desc: 'เชื่อมโยงความรู้ด้วย Mind Map และ Mandala Chart', tag: 'See connections', icon: Sparkles },
];

function App() {
  const [active, setActive] = useState<Section>('Home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [completed, setCompleted] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem('els-v2-completed') || '[]'); } catch { return []; }
  });
  const toggleDone = (title: string) => {
    const next = completed.includes(title) ? completed.filter(x => x !== title) : [...completed, title];
    setCompleted(next); localStorage.setItem('els-v2-completed', JSON.stringify(next));
  };
  const groups = ['STUDIO', 'KNOWLEDGE', 'TOOLS'];
  const visibleNav = nav.filter(item => item.label.toLowerCase().includes(query.toLowerCase()));
  const title = active === 'Home' ? 'Your English journey starts here.' : active;
  const subtitle = active === 'Home'
    ? 'พื้นที่เรียนภาษาอังกฤษที่เชื่อมโยงความรู้ การฝึกฝน และพัฒนาการของคุณไว้ด้วยกัน'
    : 'Knowledge Foundation · Phase 1';

  return <div className="app-shell">
    <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
      <div className="brand"><div className="brand-mark"><GraduationCap size={22}/></div><div><b>English Learning</b><span>STUDIO <i>V2.0</i></span></div><button className="close-nav" onClick={() => setMobileOpen(false)}><X size={18}/></button></div>
      <div className="nav-search"><Search size={16}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="ค้นหาเมนู..." /></div>
      <nav>{groups.map(group => <div className="nav-group" key={group}><small>{group}</small>{visibleNav.filter(n => n.group === group).map(item => { const Icon = item.icon; return <button key={item.label} className={`nav-item ${active === item.label ? 'selected' : ''}`} onClick={() => { setActive(item.label); setMobileOpen(false); }}><Icon size={17}/><span>{item.label}</span>{active === item.label && <span className="nav-dot"/>}</button>})}</div>)}</nav>
      <div className="sidebar-bottom"><div className="profile-mini"><div className="avatar">L</div><div><b>My Learning Space</b><span>Personal workspace</span></div><Settings size={17}/></div></div>
    </aside>
    {mobileOpen && <button className="scrim" aria-label="ปิดเมนู" onClick={() => setMobileOpen(false)}/>}
    <main className="main">
      <header className="topbar"><button className="menu-btn" onClick={() => setMobileOpen(true)}><Menu/></button><div className="breadcrumb">English Learning Studio <span>/</span> <b>{active}</b></div><div className="top-actions"><span className="today-pill"><span/> Learning space</span><div className="avatar small">L</div></div></header>
      <div className="content">
        <section className="welcome">
          <div className="welcome-copy"><div className="eyebrow"><Sparkles size={14}/> PERSONAL ENGLISH LEARNING SPACE</div><h1>{title}</h1><p>{subtitle}</p><div className="welcome-actions"><button className="primary-btn" onClick={() => setActive('Knowledge Foundation')}>Explore Knowledge Foundation <ChevronRight size={17}/></button><span className="level-note"><span className="level-dot"/> Built around your learning path</span></div></div>
          <div className="welcome-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="book-illustration"><BookOpen size={68}/><Sparkles className="sparkle s1" size={20}/><Sparkles className="sparkle s2" size={14}/></div><div className="floating-note note-a"><Brain size={16}/> Grammar</div><div className="floating-note note-b"><Mic2 size={16}/> Speaking</div></div>
        </section>

        <div className="section-heading"><div><div className="eyebrow muted">PHASE 01 · KNOWLEDGE FOUNDATION</div><h2>Build your English knowledge</h2><p>เริ่มจากรากฐานที่ถูกต้อง ก่อนต่อยอดไปสู่ประสบการณ์การเรียนรู้เต็มรูปแบบ</p></div><span className="progress-count">{completed.length}/5 completed</span></div>
        <div className="module-grid">{modules.map(m => { const Icon = m.icon; const done = completed.includes(m.title); return <article className="module-card" key={m.n}><div className="card-top"><div className="module-icon"><Icon size={20}/></div><span className="module-number">{m.n}</span></div><span className="module-tag">{m.tag}</span><h3>{m.title}</h3><p>{m.desc}</p><div className="card-bottom"><button className={done ? 'done-btn' : 'text-btn'} onClick={() => toggleDone(m.title)}>{done ? 'Marked complete ✓' : 'Mark as reviewed'} <ChevronRight size={15}/></button><button className="bookmark-btn" aria-label="บันทึกโมดูล" onClick={() => setActive(m.title.startsWith('Grammar') ? 'Grammar' : m.title.startsWith('Sentence') ? 'Sentence Structures' : m.title.startsWith('Question') ? 'Question Structures' : m.title.startsWith('Vocabulary') ? 'Vocabulary' : 'Mind Maps')}><Bookmark size={17}/></button></div></article>})}</div>

        <div className="lower-grid">
          <section className="panel learning-panel"><div className="panel-heading"><div><span className="eyebrow muted">YOUR LEARNING ROUTE</span><h2>Foundation learning path</h2></div><span className="soft-chip">Phase 1</span></div><div className="route-list">{['Understand how English works','Build clear sentences','Ask questions with confidence','Grow vocabulary in context'].map((s,i)=><div className="route-row" key={s}><div className={`route-index ${i===0?'current':''}`}>{String(i+1).padStart(2,'0')}</div><div className="route-text"><b>{s}</b><span>{['Grammar foundations','Sentence patterns','Question forms','Words & collocations'][i]}</span></div><span className={`route-status ${i===0?'active':''}`}>{i===0?'Start here':'Up next'}</span></div>)}</div></section>
          <section className="panel focus-panel"><div className="focus-icon"><Clock3 size={20}/></div><span className="eyebrow muted">STUDY RHYTHM</span><h2>Your 90-minute plan</h2><p>รูปแบบการเรียนที่ผสานบทเรียน การฟัง การฝึกประโยค และการพูด</p><div className="time-bars"><div><span>Lesson & guided study</span><b>25 min</b><i style={{width:'28%'}}/></div><div><span>Listening / YouTube</span><b>20 min</b><i style={{width:'22%'}}/></div><div><span>Sentence practice</span><b>15 min</b><i style={{width:'17%'}}/></div><div><span>AI speaking</span><b>20 min</b><i style={{width:'22%'}}/></div><div><span>Notes & review</span><b>10 min</b><i style={{width:'11%'}}/></div></div></section>
        </div>
        <footer>ENGLISH LEARNING STUDIO <span>V2.0 · FOUNDATION BUILD</span></footer>
      </div>
    </main>
  </div>;
}
export default App;
