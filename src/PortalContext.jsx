import { createContext, useContext, useEffect, useState } from 'react';
import { initialStudents } from './data';

const PortalContext = createContext();
export const usePortal = () => useContext(PortalContext);

// Read saved data, or use the starting value
const load = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
};

export function PortalProvider({ children }) {
  const [students, setStudents] = useState(() => load('students', initialStudents));
  const [enrolled, setEnrolled] = useState(() => load('enrolled', []));

  useEffect(() => localStorage.setItem('students', JSON.stringify(students)), [students]);
  useEffect(() => localStorage.setItem('enrolled', JSON.stringify(enrolled)), [enrolled]);

  const addStudent = (student) => { setStudents([...students, student]); log(`Added student: ${student.name}`); };
  const updateStudent = (student) => {
    log(`Updated student: ${student.name}`);
    setStudents(students.map((s) => (s.regNo === student.regNo ? { ...s, ...student } : s)));
  };
  const deleteStudent = (regNo) => { setStudents(students.filter((s) => s.regNo !== regNo)); log(`Deleted record: ${regNo}`); };
  const toggleCourse = (code) => {
    log(enrolled.includes(code) ? `Dropped ${code}` : `Enrolled in ${code}`);
    setEnrolled(enrolled.includes(code) ? enrolled.filter((c) => c !== code) : [...enrolled, code]);
  };

  const [saved, setSaved] = useState(() => load('saved', []));
  const [theme, setTheme] = useState(() => load('theme-v2', 'dark'));

  useEffect(() => localStorage.setItem('saved', JSON.stringify(saved)), [saved]);
  useEffect(() => {
    localStorage.setItem('theme-v2', JSON.stringify(theme));
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const [activity, setActivity] = useState(() => load('activity', []));
  useEffect(() => localStorage.setItem('activity', JSON.stringify(activity)), [activity]);
  const log = (text) => setActivity((old) => [{ id: Date.now(), text }, ...old].slice(0, 7));

  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');
  const toggleBook = (book) => {
    log(saved.some((b) => b.key === book.key) ? `Removed book: ${book.title}` : `Saved book: ${book.title}`);
    setSaved(saved.some((b) => b.key === book.key) ? saved.filter((b) => b.key !== book.key) : [...saved, book]);
  };

  const value = { activity, saved, toggleBook, theme, toggleTheme, students, enrolled, addStudent, updateStudent, deleteStudent, toggleCourse };
  return <PortalContext.Provider value={value}>{children}</PortalContext.Provider>;
}
