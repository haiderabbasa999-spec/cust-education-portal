import ReactDOM from 'react-dom/client';
import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
import { PortalProvider } from './PortalContext';
import Home from './pages/Home';
import Courses from './pages/Courses';
import CourseDetails from './pages/CourseDetails';
import Students from './pages/Students';
import Library from './pages/Library';
import './styles.css';

const links = [['/', 'Home'], ['/courses', 'Courses'], ['/students', 'Students'], ['/library', 'Library']];

const App = () => (
  <>
    <header>
      <strong>CUST Education Portal</strong>
      <nav>{links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}</nav>
    </header>
    <main>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:code" element={<CourseDetails />} />
        <Route path="/students" element={<Students />} />
        <Route path="/library" element={<Library />} />
        <Route path="*" element={<p>Page not found. Use the menu above.</p>} />
      </Routes>
    </main>
    
  </>
);

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter><PortalProvider><App /></PortalProvider></BrowserRouter>
);
