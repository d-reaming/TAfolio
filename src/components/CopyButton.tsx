import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Link2 } from 'lucide-react';

export default function CopyButton({ value, email = false }: { value: string; email?: boolean }) {
  const [result, setResult] = useState<'done' | 'failed'>();
  const reset = useRef<number>();
  useEffect(() => () => clearTimeout(reset.current), []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setResult('done');
    } catch {
      setResult('failed');
    }
    clearTimeout(reset.current);
    reset.current = window.setTimeout(() => setResult(undefined), 3000);
  }
  const label = email ? '复制邮箱' : '复制链接';
  const text = result === 'done' ? '已复制' : result === 'failed' ? (email ? '请手动复制邮箱' : '请复制地址栏链接') : label;
  const Icon = result === 'done' ? Check : email ? Copy : Link2;
  return <button className="copy-button" data-feedback={result} onClick={copy} aria-label={label}>
    <Icon size={16} /><span aria-live="polite">{text}</span>
  </button>;
}
