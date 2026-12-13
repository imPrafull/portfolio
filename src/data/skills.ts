interface SkillGroup {
  label: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  { label: 'Frontend', items: ['Angular', 'React', 'TypeScript', 'Svelte', 'HTML/CSS'] },
  { label: 'Mobile & desktop', items: ['Ionic', 'Capacitor', 'Electron'] },
  { label: 'Backend', items: ['Node.js', 'MongoDB'] },
];
