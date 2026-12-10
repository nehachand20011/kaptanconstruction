export type JobType = 'full-time' | 'part-time' | 'contract';

export interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  type: JobType;
  description: string;
  requirements: string[];
  postedDate: string;
}
