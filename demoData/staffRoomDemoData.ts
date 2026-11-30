export type StaffRoomCardState =
  | 'unpreped'
  | 'preped'
  | 'live_now'
  | 'reflect'
  | 'check_again';

export const STAFF_ROOM_STATE_META: Record<
  StaffRoomCardState,
  {
    statusLabel: string;
    badgeBackground: string;
    badgeTextColor: string;
  }
> = {
  unpreped: {
    statusLabel: 'Unpreped',
    badgeBackground: '#FBF2DF',
    badgeTextColor: '#87590A',
  },
  preped: {
    statusLabel: 'Preped',
    badgeBackground: '#E8F0FC',
    badgeTextColor: '#1E4FA6',
  },
  live_now: {
    statusLabel: 'Live now',
    badgeBackground: '#1F1E1C',
    badgeTextColor: '#FFFFFF',
  },
  reflect: {
    statusLabel: 'Reflect',
    badgeBackground: '#FBF2DF',
    badgeTextColor: '#87590A',
  },
  check_again: {
    statusLabel: 'Check again',
    badgeBackground: '#FBF2DF',
    badgeTextColor: '#87590A',
  },
};

export type StaffRoomCardDemo = {
  id: string;
  state: StaffRoomCardState;
  classTitle: string;
  studentCountLabel: string;
  scheduleLabel: string;
  lectureTitle: string;
  topic: string;
  completed: number;
  total: number;
};

export const DEMO_STAFF_ROOM_CARDS: StaffRoomCardDemo[] = [
  {
    id: '1',
    state: 'unpreped',
    classTitle: 'VIII-A · Algebra',
    studentCountLabel: '48 students',
    scheduleLabel: 'Today 11:30',
    lectureTitle: 'Lecture 6 · Perfect squares',
    topic: 'Factorisation',
    completed: 21,
    total: 57,
  },
  {
    id: '2',
    state: 'preped',
    classTitle: 'VII-B · Geometry',
    studentCountLabel: '42 students',
    scheduleLabel: 'Today 13:00',
    lectureTitle: 'Lecture 4 · Triangles',
    topic: 'Congruence',
    completed: 40,
    total: 52,
  },
  {
    id: '3',
    state: 'live_now',
    classTitle: 'IX-C · Science',
    studentCountLabel: '36 students',
    scheduleLabel: 'Now 10:15',
    lectureTitle: 'Lecture 9 · Motion',
    topic: 'Velocity',
    completed: 18,
    total: 45,
  },
  {
    id: '4',
    state: 'reflect',
    classTitle: 'VIII-B · Algebra',
    studentCountLabel: '45 students',
    scheduleLabel: 'Yesterday 09:00',
    lectureTitle: 'Lecture 5 · Polynomials',
    topic: 'Remainder theorem',
    completed: 57,
    total: 57,
  },
  {
    id: '5',
    state: 'check_again',
    classTitle: 'X-A · Trigonometry',
    studentCountLabel: '39 students',
    scheduleLabel: 'Today 14:30',
    lectureTitle: 'Lecture 2 · Identities',
    topic: 'Sin & Cos',
    completed: 12,
    total: 40,
  },
  {
    id: '6',
    state: 'unpreped',
    classTitle: 'VI-A · Arithmetic',
    studentCountLabel: '50 students',
    scheduleLabel: 'Tomorrow 08:40',
    lectureTitle: 'Lecture 1 · Fractions',
    topic: 'Mixed numbers',
    completed: 5,
    total: 30,
  },
  {
    id: '7',
    state: 'preped',
    classTitle: 'VII-A · Algebra',
    studentCountLabel: '44 students',
    scheduleLabel: 'Today 15:45',
    lectureTitle: 'Lecture 8 · Equations',
    topic: 'Linear pairs',
    completed: 33,
    total: 48,
  },
  {
    id: '8',
    state: 'live_now',
    classTitle: 'X-B · Physics',
    studentCountLabel: '41 students',
    scheduleLabel: 'Now 11:00',
    lectureTitle: 'Lecture 3 · Force',
    topic: 'Newton laws',
    completed: 22,
    total: 50,
  },
  {
    id: '9',
    state: 'reflect',
    classTitle: 'IX-A · Chemistry',
    studentCountLabel: '38 students',
    scheduleLabel: 'Yesterday 14:00',
    lectureTitle: 'Lecture 7 · Atoms',
    topic: 'Periodic table',
    completed: 46,
    total: 46,
  },
  {
    id: '10',
    state: 'check_again',
    classTitle: 'VI-B · Geometry',
    studentCountLabel: '47 students',
    scheduleLabel: 'Today 16:15',
    lectureTitle: 'Lecture 5 · Angles',
    topic: 'Right angles',
    completed: 9,
    total: 35,
  },
];
