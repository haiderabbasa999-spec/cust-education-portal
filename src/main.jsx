import ReactDOM from 'react-dom/client';
import { BrowserRouter, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { BookOpen, Calculator, CalendarCheck, GraduationCap, LayoutDashboard, Users } from 'lucide-react';
import { PortalProvider, usePortal } from './PortalContext';
import Home from './pages/Home';
import Courses from './pages/Courses';
import CourseDetails from './pages/CourseDetails';
import Students from './pages/Students';
import Library from './pages/Library';
import Gpa from './pages/Gpa';
import Planner from './pages/Planner';
import QuickSearch from './components/QuickSearch';
import './styles.css';

const links = [['/', 'Home', LayoutDashboard], ['/courses', 'Courses', GraduationCap], ['/students', 'Students', Users], ['/library', 'Library', BookOpen], ['/gpa', 'GPA', Calculator], ['/planner', 'Planner', CalendarCheck]];

// Glow that follows the mouse over cards
window.addEventListener('pointermove', (e) => {
  const box = e.target.closest?.('.card, .panel, .hero');
  if (!box) return;
  const { left, top } = box.getBoundingClientRect();
  box.style.setProperty('--x', `${e.clientX - left}px`);
  box.style.setProperty('--y', `${e.clientY - top}px`);
});

const startedAt = Date.now();
// Small pop-up message for the newest action
const Toast = () => {
  const [latest] = usePortal().activity;
  return latest?.id > startedAt ? <div className="toast" role="status" key={latest.id}>{latest.text}</div> : null;
};

const ThemeButton = () => {
  const { theme, toggleTheme } = usePortal();
  return <button className="theme" onClick={toggleTheme}>{theme === 'light' ? 'Dark mode' : 'Light mode'}</button>;
};

const App = () => {
  const { pathname } = useLocation();
  return (
  <>
    <header>
      <strong>CUST Education Portal</strong>
      <nav>{links.map(([to, label, Icon]) => <NavLink key={to} to={to} end={to === '/'}><Icon size={18} />{label}</NavLink>)}</nav>
      <QuickSearch pages={links} />
      <ThemeButton />
    </header>
    <main className="page" key={pathname}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:code" element={<CourseDetails />} />
        <Route path="/students" element={<Students />} />
        <Route path="/library" element={<Library />} />
        <Route path="/gpa" element={<Gpa />} />
        <Route path="/planner" element={<Planner />} />
        <Route path="*" element={<p>Page not found. Use the menu above.</p>} />
      </Routes>
    </main>
    <Toast />
    
  </>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter><PortalProvider><App /></PortalProvider></BrowserRouter>
);
