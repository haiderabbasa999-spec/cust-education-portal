import { useState } from 'react';
import { courses } from '../data';
import useSaved from '../useSaved';

export default function Planner() {
  const [tasks, setTasks] = useSaved('tasks', []);
  const [form, setForm] = useState({ title: '', course: courses[0].code, due: '' });
  const [filter, setFilter] = useState('All');
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const add = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    setTasks([...tasks, { ...form, title: form.title.trim(), id: Date.now(), done: false }]);
    setForm({ ...form, title: '' });
  };
  const toggle = (id) => setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  const remove = (id) => setTasks(tasks.filter((t) => t.id !== id));

  const today = new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD
  const shown = tasks
    .filter((t) => filter === 'All' || (filter === 'Done') === t.done)
    .sort((a, b) => a.due.localeCompare(b.due));

  return (
    <>
      <h1>Assignment planner</h1>
      <form className="row" onSubmit={add}>
        <input aria-label="Task" name="title" placeholder="Task name" value={form.title} onChange={change} required />
        <select aria-label="Course" name="course" value={form.course} onChange={change}>
          {courses.map((c) => <option key={c.code} value={c.code}>{c.title}</option>)}
        </select>
        <input aria-label="Due date" name="due" type="date" value={form.due} onChange={change} required />
        <button>Add task</button>
      </form>
      <div className="row">
        {['All', 'Pending', 'Done'].map((f) => <button key={f} className={f === filter ? '' : 'quiet'} onClick={() => setFilter(f)}>{f}</button>)}
      </div>
      <div className="track"><i style={{ width: `${tasks.length ? (tasks.filter((t) => t.done).length / tasks.length) * 100 : 0}%` }} /></div>
      {shown.length === 0 && <p>No tasks here. Add one above.</p>}
      {shown.map((t) => (
        <article className="panel task" key={t.id}>
          <input type="checkbox" aria-label={`Mark ${t.title} done`} checked={t.done} onChange={() => toggle(t.id)} />
          <span className={t.done ? 'done' : ''}>{t.title} <small>{t.course}, due {t.due}</small></span>
          {!t.done && t.due < today && <strong className="error">Overdue</strong>}
          <button className="quiet" onClick={() => remove(t.id)}>Delete</button>
        </article>
      ))}
    </>
  );
}
