export type StaffRoomCardState =
  | 'unpreped'
  | 'preped'
  | 'live_now'
  | 'reflect'
  | 'check_again';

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
];
