import type {AchievementItem} from './types';

/**
 * Achievements & Leadership Activities
 * Add awards, competition placements, or campus leadership roles here.
 */
export const achievements: AchievementItem[] = [
  {
    id: 'query-verse-3rd',
    title: 'Query Verse',
    organization: 'Karpagam College of Engineering',
    category: 'Competition',
    distinction: '3rd Prize',
    description:
      'Secured third place in the inter-collegiate SQL and database querying competition through accurate query formulation and time-bound problem solving.',
    icon: 'trophy',
  },
  {
    id: 'paper-presentation-2nd',
    title: 'Paper Presentation',
    organization: 'Ganesh Engineering College',
    category: 'Presentation',
    distinction: '2nd Prize',
    description:
      'Awarded second place for presenting technical research clearly, articulating system architecture, practical applicability, and responding to evaluator questions.',
    icon: 'award',
  },
  {
    id: 'campus-coders-league-finale',
    title: 'KIOT Campus Coders League Season I',
    organization: 'Knowledge Institute of Technology',
    category: 'Competition',
    distinction: 'Grand Finale',
    description:
      'Advanced through competitive coding rounds to reach the Grand Finale of Season I, demonstrating algorithmic thinking under timed constraints.',
    icon: 'code',
  },
  {
    id: 'kiot-cse-scintel',
    title: 'KIOT CSE SCINTEL',
    organization: 'Department of Computer Science and Engineering',
    category: 'Leadership',
    distinction: 'Executive Member & Joint Secretary',
    description:
      'Served in core student leadership roles coordinating technical events, workshops, and peer-driven initiatives across the CSE community.',
    icon: 'users',
  },
  {
    id: 'campus-coders-league-2',
    title: 'Campus Coders League 2.0',
    organization: 'Knowledge Institute of Technology',
    category: 'Leadership',
    distinction: 'Promotion Team Head',
    description:
      'Led outreach and promotional planning for Campus Coders League 2.0, driving student participation and coordinated event communication.',
    icon: 'megaphone',
  },
];
