interface GlanceItem {
  k: string;
  v: string;
  vMobile?: string;
  sub: string;
  subMobile: string;
}

interface Profile {
  name: string;
  title: string;
  experience: string;
  location: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  resume: string;
  intro: string;
  introMobile: string;
  glance: GlanceItem[];
  about: string[];
  aboutMobile: string;
  contactTitle: string;
  contactLine: string;
}

export const PROFILE: Profile = {
  name: 'Prafull Sakpal',
  title: 'Senior Frontend Engineer',
  experience: '6+ years',
  location: 'Mumbai, India',
  email: 'prafullsakpal158@gmail.com',
  phone: '+91 97698 65736',
  github: 'https://github.com/imPrafull',
  linkedin: 'https://linkedin.com/in/prafullsakpal',
  resume: '/resume-prafull-sakpal.pdf',
  intro: 'I build responsive web and mobile applications that are fast, reliable and focused on the people using them. Most of my work is in Angular, Ionic and React, with Node.js and MongoDB when a product needs to be delivered end to end.',
  introMobile: 'I build responsive web and mobile apps that are fast, reliable and user-focused — mostly in Angular, Ionic and React.',
  glance: [
    { k: 'Experience', v: '6+ years', sub: 'Across 4 teams since 2019', subMobile: '4 teams since 2019' },
    { k: 'Focus', v: 'Frontend & mobile', sub: 'Web apps and cross-platform apps', subMobile: 'Web and cross-platform apps' },
    { k: 'Core stack', v: 'Angular · Ionic · React', vMobile: 'Angular · Ionic', sub: 'Plus TypeScript, Node.js, MongoDB', subMobile: 'React, TypeScript, Node.js' },
    { k: 'Last role', v: 'Software Developer', sub: 'I2E Consulting, 2022–2025', subMobile: 'I2E Consulting, 2022-25' },
  ],
  about: [
    "I'm a software developer based in Mumbai. Angular and Ionic have been at the centre of my work at every team I've joined, building products for publishers, retailers and gyms.",
    'Outside of client work I explore other frontend tools like Next.js and build Node.js APIs, which gives me a full-stack view when making frontend decisions.',
  ],
  aboutMobile: "Based in Mumbai. Angular and Ionic have been at the centre of my work at every team I've joined; on the side I explore other frontend tools like Next.js and build Node.js APIs.",
  contactTitle: "Let's build something.",
  contactLine: 'Frontend roles, freelance work or a question about something I built — email is quickest.',
};

export const MAILTO = `mailto:${PROFILE.email}`;
export const TEL = `tel:${PROFILE.phone.replace(/\s/g, '')}`;
