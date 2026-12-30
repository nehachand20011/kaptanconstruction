import { JobOpening } from '../models';

export const JOB_OPENINGS: JobOpening[] = [
  {
    id: '1',
    title: 'Senior Site Engineer',
    department: 'Engineering',
    location: 'Kathmandu, Nepal',
    type: 'full-time',
    description:
      'We are looking for an experienced Senior Site Engineer to oversee construction activities on-site, ensuring work meets quality standards, safety regulations, and project timelines.',
    requirements: [
      "Bachelor's degree in Civil Engineering",
      '7+ years of construction site experience',
      'Strong knowledge of building codes and standards',
      'Excellent leadership and communication skills',
      'Proficiency in project management software',
    ],
    postedDate: '2026-01-15',
  },
  {
    id: '2',
    title: 'Project Manager',
    department: 'Project Management',
    location: 'Bhaktapur, Nepal',
    type: 'full-time',
    description:
      'Seeking a seasoned Project Manager to lead large-scale construction projects from inception through completion. Must be capable of managing budgets, schedules, teams, and client relationships.',
    requirements: [
      "Bachelor's or Master's in Construction Management or Civil Engineering",
      '10+ years of project management experience',
      'PMP or equivalent certification preferred',
      'Proven track record of delivering projects on time and within budget',
      'Excellent stakeholder management skills',
    ],
    postedDate: '2026-02-01',
  },
  {
    id: '3',
    title: 'Safety Officer',
    department: 'Health & Safety',
    location: 'Pokhara, Nepal',
    type: 'full-time',
    description:
      'Join our health and safety team to ensure all construction activities comply with safety regulations. Conduct site inspections, safety training, and incident investigations.',
    requirements: [
      "Bachelor's degree in Occupational Health & Safety or related field",
      '3+ years in construction safety management',
      'OSHA or equivalent certification',
      'Strong knowledge of construction safety regulations',
      'Excellent attention to detail',
    ],
    postedDate: '2026-02-10',
  },
  {
    id: '4',
    title: 'Structural Engineer',
    department: 'Engineering',
    location: 'Lalitpur, Nepal',
    type: 'full-time',
    description:
      'Design and analyze structural systems for buildings, bridges, and infrastructure projects. Work closely with architects and construction teams to ensure structural integrity and compliance.',
    requirements: [
      "Bachelor's or Master's in Structural Engineering",
      '5+ years of structural design experience',
      'Proficiency in structural analysis software',
      'Knowledge of seismic design principles',
      'PE or equivalent license preferred',
    ],
    postedDate: '2026-02-15',
  },
  {
    id: '5',
    title: 'Construction Accountant',
    department: 'Finance',
    location: 'Biratnagar, Nepal',
    type: 'full-time',
    description:
      'Manage financial operations for construction projects including cost tracking, budgeting, invoicing, and financial reporting. Ensure accurate project cost management.',
    requirements: [
      "Bachelor's degree in Accounting or Finance",
      '4+ years of accounting experience, preferably in construction',
      'Knowledge of construction accounting principles',
      'Proficiency in accounting software',
      'Strong analytical skills',
    ],
    postedDate: '2026-03-01',
  },
  {
    id: '6',
    title: 'Heavy Equipment Operator',
    department: 'Operations',
    location: 'Birganj, Nepal',
    type: 'full-time',
    description:
      'Operate heavy construction equipment including excavators, bulldozers, and cranes. Ensure safe and efficient operation in compliance with site safety protocols.',
    requirements: [
      'Valid heavy equipment operator license',
      '3+ years of operating experience',
      'Knowledge of equipment maintenance',
      'Strong safety awareness',
      'Ability to work in various weather conditions',
    ],
    postedDate: '2026-03-10',
  },
];
