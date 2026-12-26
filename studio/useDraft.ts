import { useCallback, useEffect, useRef, useState } from 'react';
import { request, type Draft, type Form } from './model';

// Serialize automatic and explicit saves. Old tabs cannot overwrite newer revisions.
export function useDraft(initial: Draft) {
  const [form, setForm] = useState(initial.form);
  const [status, setStatus] = useState(initial.revision ? '草稿已保存' : '');
  const [problem, setProblem] = useState('');
  const doc = useRef(initial);
  const last = useRef(initial.form);
  const latest = useRef(initial.form);
  const queue = useRef(Promise.resolve());
  const timer = useRef<number>();

  const save = useCallback((force = false) => {
    clearTimeout(timer.current);
    const task = queue.current.then(async () => {
      const snapshot = latest.current;
      if (snapshot === last.current && (!force || doc.current.revision)) return;
      setStatus('正在保存…');
      const next = { ...doc.current, form: snapshot };
      const result = await request<Pick<Draft, 'revision' | 'updated'>>('save', next);
      doc.current = { ...next, ...result };
      last.current = snapshot;
      history.replaceState(null, '', '#draft=' + initial.key);
      if (snapshot === latest.current) {
        setStatus('草稿已保存');
        setProblem('');
      }
    });
    queue.current = task.catch((e: Error) => {
      setStatus('未保存');
      setProblem(e.message);
    });
    return task.then(() => doc.current);
  }, [initial.key]);

  function change(update: Partial<Form>) {
    const next = { ...latest.current, ...update };
    latest.current = next;
    setForm(next);
    setStatus('待保存');
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => save().catch(() => {}), 700);
  }

  useEffect(() => {
    function warn(event: BeforeUnloadEvent) {
      if (last.current === latest.current) return;
      event.preventDefault();
      event.returnValue = true;
    }
    window.addEventListener('beforeunload', warn);
    return () => {
      clearTimeout(timer.current);
      window.removeEventListener('beforeunload', warn);
    };
  }, []);

  return { form, change, save, status, problem, dirty: () => latest.current !== last.current };
}
