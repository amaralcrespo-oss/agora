
export interface Deliverable {
  id: number;
  title: string;
  description: string;
}

export interface TimelinePhase {
  months: string;
  title: string;
  description: string;
}

export interface TimelineAct {
  title: string;
  subtitle: string;
  focus: string;
  promise: string;
  phases: TimelinePhase[];
}

export interface Problem {
    text: string;
}
