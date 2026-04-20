// components/store/AnimNum.tsx
'use client';
import { useState, useEffect } from 'react';

interface AnimNumProps {
  val: number;
  suffix?: string;
}

export default function AnimNum({ val, suffix = '' }: AnimNumProps) {
  const [cur, setCur] = useState(0);

  useEffect(() => {
    let n = 0;
    const step = val / 45;
    const id = setInterval(() => {
      n += step;
      if (n >= val) {
        setCur(val);
        clearInterval(id);
      } else {
        setCur(Math.floor(n));
      }
    }, 18);
    return () => clearInterval(id);
  }, [val]);

  return <>{cur.toLocaleString()}{suffix}</>;
}