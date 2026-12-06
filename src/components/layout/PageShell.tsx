import { type ReactNode, useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface PageShellProps {
  title: string;
  description: string;
  fullBleed?: boolean;
  children: ReactNode;
}

export function PageShell({
  title,
  description,
  fullBleed = false,
  children,
}: PageShellProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }
  }, [title, description]);

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0.94, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.16, ease: [0.22, 1, 0.36, 1] }}
      className={
        fullBleed
          ? 'mx-auto max-w-[1320px] px-4 py-5 sm:px-6 sm:py-7'
          : 'mx-auto max-w-[1320px] px-4 py-6 sm:px-7 sm:py-9'
      }
    >
      {children}
    </motion.div>
  );
}
