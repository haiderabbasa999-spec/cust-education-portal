import { useEffect, useState } from 'react';

// useState that is remembered in the browser
export default function useSaved(key, start) {
  const [value, setValue] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? start; } catch { return start; }
  });
  useEffect(() => localStorage.setItem(key, JSON.stringify(value)), [key, value]);
  return [value, setValue];
}
