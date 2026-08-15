import { useEffect, useState } from "react";

export default function useCountUp(target: number | string, duration = 1000, start = true) {
  const [value, setValue] = useState<number>(0);
  useEffect(() => {
    if (!start || typeof target !== "number") return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, start]);
  return value;
}
