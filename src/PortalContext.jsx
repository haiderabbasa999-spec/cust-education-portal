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

  const addStudent = (student) => setStudents([...students, student]);
  const updateStudent = (student) =>
    setStudents(students.map((s) => (s.regNo === student.regNo ? { ...s, ...student } : s)));
  const deleteStudent = (regNo) => setStudents(students.filter((s) => s.regNo !== regNo));
  const toggleCourse = (code) =>
    setEnrolled(enrolled.includes(code) ? enrolled.filter((c) => c !== code) : [...enrolled, code]);

  const value = { students, enrolled, addStudent, updateStudent, deleteStudent, toggleCourse };
  return <PortalContext.Provider value={value}>{children}</PortalContext.Provider>;
}
