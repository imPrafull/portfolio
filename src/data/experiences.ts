export interface Experience {
  company: string;
  role: string;
  roleMobile?: string;
  time: string;
  /** Years only, for mobile. */
  short: string;
  description: string;
  descriptionMobile: string;
  stack: string[];
}

export const EXPERIENCES: Experience[] = [
  { company: 'I2E Consulting', role: 'Software Developer', time: 'Sep 2022 — Sep 2025', short: '2022–25',
    description: 'Developed a mobile and web app for an I2E client that gives readers access to eBooks and audiobooks, built with Angular and Ionic.',
    descriptionMobile: 'Developed a mobile and web app for an I2E client that gives readers access to eBooks and audiobooks.',
    stack: ['Angular', 'Ionic'] },
  { company: 'Bitkraft Technologies', role: 'Software Engineer', time: 'Apr 2021 — Aug 2022', short: '2021–22',
    description: 'Built NIC Smart Hub, a platform for suppliers, retailers and employees. Developed an admin portal for a code-learning platform and maintained an employee-management portal.',
    descriptionMobile: 'Built NIC Smart Hub for suppliers, retailers and employees; an admin portal for a code-learning platform; maintained an employee-management portal.',
    stack: ['Angular', 'Ionic', 'Capacitor', 'React', 'Node.js', 'MongoDB', 'Material UI'] },
  { company: 'Grip Technologies', role: 'Ionic Mobile App Developer', roleMobile: 'Ionic Developer', time: 'Jan 2020 — Mar 2021', short: '2020–21',
    description: 'Developed mobile apps for clients of FitnessForce, whose portfolio spans the gym and fitness industry.',
    descriptionMobile: 'Developed mobile apps for FitnessForce clients across the gym industry.',
    stack: ['Angular', 'Ionic'] },
  { company: 'SPJIMR', role: 'Intern', time: 'Jul 2019 — Oct 2019', short: '2019',
    description: 'Maintained and updated the official website of one of India’s leading business schools.',
    descriptionMobile: 'Maintained and updated the business school’s official website.',
    stack: ['Drupal'] },
];
