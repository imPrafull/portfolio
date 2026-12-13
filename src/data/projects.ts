import type { StaticImageData } from 'next/image';
import taskclipImg from '@/assets/projects/taskclip.jpg';
import moviesNowImg from '@/assets/projects/movies-now.jpeg';
import recipeBookImg from '@/assets/projects/recipe-book.jpeg';
import ticTacToeImg from '@/assets/projects/tic-tac-toe.png';
import projectManagerImg from '@/assets/projects/project-manager.png';
import shoppingCartImg from '@/assets/projects/shopping-cart.png';
import placepickerImg from '@/assets/projects/placepicker.png';
import reactQuizImg from '@/assets/projects/react-quiz.png';
import eventManagerImg from '@/assets/projects/event-manager.png';

interface Project {
  name: string;
  description: string;
  img: StaticImageData;
  demoLink: string;
}

export interface FeaturedProject extends Project {
  stack: string[];
  /** Shorter description for mobile. */
  short: string;
  alt: string;
  githubLink: string;
}

export type ExperimentProject = Project;

export const PROJECTS: FeaturedProject[] = [
  {
    name: 'Recipe Book',
    stack: ['Angular', 'Node.js', 'MongoDB'],
    description: 'Manage a personal recipe collection: add recipes, build ingredient lists and send them straight to a shopping list, behind secure authentication.',
    short: 'Manage recipes, build ingredient lists and send them to a shopping list.',
    img: recipeBookImg,
    alt: 'Recipe Book app on three phone screens',
    demoLink: 'https://recipebook-ag.netlify.app/',
    githubLink: 'https://github.com/imPrafull/Recipe-Book',
  },
  {
    name: 'MoviesNow',
    stack: ['React', 'HTML/CSS'],
    description: 'Browse films in theatres now and upcoming releases, with full details pulled live from The Movie Database API.',
    short: 'Films in theatres now and upcoming, via The Movie Database API.',
    img: moviesNowImg,
    alt: 'MoviesNow app on two phone screens',
    demoLink: 'https://moviesnow1.netlify.app/',
    githubLink: 'https://github.com/imPrafull/React-Movie-App',
  },
  {
    name: 'Task Clip',
    stack: ['Svelte', 'Node.js', 'MongoDB'],
    description: 'Create, organise and track tasks behind secure authentication. Built to learn Svelte on the frontend, with Node.js and MongoDB behind it.',
    short: 'Create, organise and track tasks behind secure authentication.',
    img: taskclipImg,
    alt: 'Task Clip on a laptop and phone',
    demoLink: 'https://taskclip.netlify.app/',
    githubLink: 'https://github.com/imPrafull/task-clip',
  },
];

export const MORE_PROJECTS: ExperimentProject[] = [
  {
    name: 'Event Manager',
    description: 'Organise and manage events',
    img: eventManagerImg,
    demoLink: 'https://event-manager-react.netlify.app/',
  },
  {
    name: 'Project Manager',
    description: 'Organise tasks and track project progress',
    img: projectManagerImg,
    demoLink: 'https://imPrafull.github.io/React-complete-guide/06-project-management',
  },
  {
    name: 'Shopping Cart',
    description: 'Browse products and manage a cart',
    img: shoppingCartImg,
    demoLink: 'https://imPrafull.github.io/React-complete-guide/07-shopping-cart',
  },
  {
    name: 'Placepicker',
    description: 'Pick places to visit from a curated list',
    img: placepickerImg,
    demoLink: 'https://imPrafull.github.io/React-complete-guide/12-placepicker-hooks',
  },
  {
    name: 'React Quiz',
    description: 'Test your knowledge of React',
    img: reactQuizImg,
    demoLink: 'https://imPrafull.github.io/React-complete-guide/09-react-quiz',
  },
  {
    name: 'Tic Tac Toe',
    description: 'The classic game, two players',
    img: ticTacToeImg,
    demoLink: 'https://imPrafull.github.io/React-complete-guide/02-tic-tac-toe',
  },
];
