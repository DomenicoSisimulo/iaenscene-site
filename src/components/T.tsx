'use client';

import { useT } from '@/contexts/LanguageContext';

export default function T({ fr, en }: { fr: string; en: string }) {
  const t = useT();
  return <>{t(fr, en)}</>;
}
