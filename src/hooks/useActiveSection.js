import { useEffect, useState } from 'react';

const SECTION_IDS = ['top', 'experience', 'projects', 'about', 'contact'];
const LAST_ID = SECTION_IDS[SECTION_IDS.length - 1];

function isAtPageBottom() {
  const { scrollHeight } = document.documentElement;
  return window.scrollY > 0 && window.innerHeight + window.scrollY >= scrollHeight - 2;
}

// The last sections are too short to scroll up to the observed band. At the bottom of the page,
// prefer the section the visitor jumped to if it's on screen, otherwise the last one.
function getBottomSection() {
  const id = window.location.hash.slice(1);
  const target = SECTION_IDS.includes(id) && document.getElementById(id);
  return target && target.getBoundingClientRect().top >= 0 ? id : LAST_ID;
}

/** Returns the id of the section currently being read. */
export default function useActiveSection() {
  const [active, setActive] = useState(SECTION_IDS[0]);

  useEffect(() => {
    const inBand = new Set();
    // Two sections can share the band, so the upper one stays current until it leaves.
    const update = () =>
      setActive((previous) => {
        if (isAtPageBottom()) return getBottomSection();
        return SECTION_IDS.find((id) => inBand.has(id)) ?? previous;
      });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (isIntersecting) inBand.add(target.id);
          else inBand.delete(target.id);
        });
        update();
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    SECTION_IDS.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('hashchange', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', update);
      window.removeEventListener('hashchange', update);
    };
  }, []);

  return active;
}
