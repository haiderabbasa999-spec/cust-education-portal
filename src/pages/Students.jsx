import { useState } from 'react';
import { usePortal } from '../PortalContext';

const empty = { regNo: '', name: '', program: 'BS Computer Science', semester: 1 };
const programs = ['BS Computer Science', 'BS Software Engineering', 'BS Artificial Intelligence', 'BBA'];

export default function Students() {
  const { students, addStudent, updateStudent, deleteStudent } = usePortal();
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const reset = () => { setForm(empty); setEditing(false); setError(''); };

  const submit = (e) => {
    e.preventDefault();
    const student = { ...form, regNo: form.regNo.trim().toUpperCase(), name: form.name.trim() };
    if (!student.regNo || !student.name) return setError('Enter both registration number and name.');
    if (!editing && students.find((s) => s.regNo === student.regNo)) return setError('That registration number already exists.');
    editing ? updateStudent(student) : addStudent(student);
    reset();
  };

  const shown = students.filter((s) => `${s.regNo} ${s.name}`.toLowerCase().includes(search.toLowerCase()));

  return (
    <>
      <h1>Student records</h1>
      <form className="row" onSubmit={submit}>
        <input aria-label="Registration number" name="regNo" placeholder="Registration number" value={form.regNo} onChange={change} disabled={editing} />
        <input aria-label="Name" name="name" placeholder="Full name" value={form.name} onChange={change} />
        <select aria-label="Program" name="program" value={form.program} onChange={change}>
          {programs.map((p) => <option key={p}>{p}</option>)}
        </select>
        <input aria-label="Semester" name="semester" type="number" min="1" max="8" required value={form.semester} onChange={change} />
        <button>{editing ? 'Save changes' : 'Add student'}</button>
        {editing && <button type="button" className="quiet" onClick={reset}>Cancel</button>}
      </form>
      {error && <p className="error">{error}</p>}
      <input aria-label="Search students" placeholder="Search records" value={search} onChange={(e) => setSearch(e.target.value)} />
      <div className="scroll">
        <table>
          <thead><tr><th>Reg. no.</th><th>Name</th><th>Program</th><th>Semester</th><th>Actions</th></tr></thead>
          <tbody>
            {shown.map((s) => (
              <tr key={s.regNo}>
                <td>{s.regNo}</td><td>{s.name}</td><td>{s.program}</td><td>{s.semester}</td>
                <td>
                  <button className="quiet" onClick={() => { setForm(s); setEditing(true); setError(''); }}>Edit</button>{' '}
                  <button className="quiet" onClick={() => { deleteStudent(s.regNo); reset(); }}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {shown.length === 0 && <p>No records found.</p>}
    </>
  );
}
