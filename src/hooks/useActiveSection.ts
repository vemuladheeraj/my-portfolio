import { useState, useEffect } from 'react';

export function useActiveSection(sectionIds: string[], offsetPercent = 0.3): string {
  const [activeSection, setActiveSection] = useState<string>(sectionIds[0] || '');

  useEffect(() => {
    const handleScroll = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom && sectionIds.length) {
        setActiveSection(sectionIds[sectionIds.length - 1]);
        return;
      }
      const scrollPosition = window.scrollY + window.innerHeight * offsetPercent;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const element = document.getElementById(id);
        if (element) {
          const top = element.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIds, offsetPercent]);

  return activeSection;
}
