
export enum SlideId {
  INTRO = 0,
  REASONS = 1,
  ONE_MORE = 2,
  PROPOSAL = 3,
  CELEBRATION = 4
}

export interface Reason {
  icon: string;
  title?: string;
  description: string;
}
