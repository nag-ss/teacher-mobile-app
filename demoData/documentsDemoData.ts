export type DocumentSource = 'Generated' | 'Uploaded';

export type DocumentDemo = {
  id: string;
  classId: string;
  chapterNumber: number;
  name: string;
  source: DocumentSource;
  lecture: string;
  added: string;
  sent: string;
};

export const DEMO_DOCUMENTS: DocumentDemo[] = [
  // Class 1 · VIII-A Algebra
  {
    id: '1-1',
    classId: '1',
    chapterNumber: 3,
    name: 'Summary · Factorisation review',
    source: 'Uploaded',
    lecture: 'Lecture 7 · Factorisation review',
    added: 'Tue 16 Nov',
    sent: 'Not sent yet',
  },
  {
    id: '1-2',
    classId: '1',
    chapterNumber: 3,
    name: 'Formula sheet · Splitting the middle term',
    source: 'Generated',
    lecture: 'Lecture 6 · Splitting the middle term',
    added: 'Mon 15 Nov',
    sent: 'Sent Mon 8:30',
  },
  {
    id: '1-3',
    classId: '1',
    chapterNumber: 3,
    name: 'Worksheet · Perfect squares',
    source: 'Uploaded',
    lecture: 'Lecture 4 · Perfect squares',
    added: 'Sun 14 Nov',
    sent: 'Sent Sun 9:15',
  },
  {
    id: '1-4',
    classId: '1',
    chapterNumber: 3,
    name: 'Quiz · Difference of squares',
    source: 'Generated',
    lecture: 'Lecture 3 · Difference of squares',
    added: 'Sat 13 Nov',
    sent: 'Not sent yet',
  },
  {
    id: '1-5',
    classId: '1',
    chapterNumber: 3,
    name: 'Notes · Common factors',
    source: 'Uploaded',
    lecture: 'Lecture 2 · Common factors',
    added: 'Fri 12 Nov',
    sent: 'Sent Fri 16:40',
  },
  {
    id: '1-6',
    classId: '1',
    chapterNumber: 3,
    name: 'Practice set · Factors & multiples',
    source: 'Generated',
    lecture: 'Lecture 1 · Factors & multiples',
    added: 'Thu 11 Nov',
    sent: 'Sent Thu 11:05',
  },
  {
    id: '1-7',
    classId: '1',
    chapterNumber: 4,
    name: 'Handout · Algebra identities',
    source: 'Generated',
    lecture: 'Lecture 1 · Variables',
    added: 'Tue 9 Nov',
    sent: 'Not sent yet',
  },
  // Class 2 · VII-B Geometry
  {
    id: '2-1',
    classId: '2',
    chapterNumber: 1,
    name: 'Notes · Types of angles',
    source: 'Generated',
    lecture: 'Lecture 1 · Types of angles',
    added: 'Mon 15 Nov',
    sent: 'Sent Mon 10:00',
  },
  {
    id: '2-2',
    classId: '2',
    chapterNumber: 1,
    name: 'Worksheet · Parallel lines',
    source: 'Uploaded',
    lecture: 'Lecture 2 · Parallel lines',
    added: 'Sun 14 Nov',
    sent: 'Not sent yet',
  },
  {
    id: '2-3',
    classId: '2',
    chapterNumber: 2,
    name: 'Quiz · Triangle congruence',
    source: 'Generated',
    lecture: 'Lecture 2 · Congruence criteria',
    added: 'Sat 13 Nov',
    sent: 'Sent Sat 12:15',
  },
  {
    id: '2-4',
    classId: '2',
    chapterNumber: 2,
    name: 'Exit ticket · Right triangles',
    source: 'Uploaded',
    lecture: 'Lecture 4 · Right triangles',
    added: 'Fri 12 Nov',
    sent: 'Sent Fri 15:40',
  },
  // Class 3 · IX-C Science
  {
    id: '3-1',
    classId: '3',
    chapterNumber: 2,
    name: 'Lab sheet · Speed & velocity',
    source: 'Generated',
    lecture: 'Lecture 2 · Speed & velocity',
    added: 'Mon 15 Nov',
    sent: 'Not sent yet',
  },
  {
    id: '3-2',
    classId: '3',
    chapterNumber: 2,
    name: 'Worksheet · Acceleration',
    source: 'Uploaded',
    lecture: 'Lecture 3 · Acceleration',
    added: 'Sun 14 Nov',
    sent: 'Sent Sun 9:00',
  },
  {
    id: '3-3',
    classId: '3',
    chapterNumber: 3,
    name: 'Notes · Newton’s laws',
    source: 'Generated',
    lecture: 'Lecture 1 · Newton’s first law',
    added: 'Sat 13 Nov',
    sent: 'Not sent yet',
  },
  // Class 4 · VIII-B Algebra
  {
    id: '4-1',
    classId: '4',
    chapterNumber: 1,
    name: 'Formula sheet · Remainder theorem',
    source: 'Generated',
    lecture: 'Lecture 2 · Remainder theorem',
    added: 'Mon 15 Nov',
    sent: 'Sent Mon 11:20',
  },
  {
    id: '4-2',
    classId: '4',
    chapterNumber: 2,
    name: 'Practice · Linear equations',
    source: 'Uploaded',
    lecture: 'Lecture 1 · One variable',
    added: 'Sun 14 Nov',
    sent: 'Not sent yet',
  },
  // Class 5 · X-A Trig
  {
    id: '5-1',
    classId: '5',
    chapterNumber: 1,
    name: 'Notes · Trig ratios',
    source: 'Generated',
    lecture: 'Lecture 1 · Ratios in a right triangle',
    added: 'Mon 15 Nov',
    sent: 'Sent Mon 8:45',
  },
  {
    id: '5-2',
    classId: '5',
    chapterNumber: 1,
    name: 'Worksheet · Sin & Cos',
    source: 'Uploaded',
    lecture: 'Lecture 2 · Sin & Cos',
    added: 'Sun 14 Nov',
    sent: 'Not sent yet',
  },
  {
    id: '5-3',
    classId: '5',
    chapterNumber: 2,
    name: 'Quiz · Basic identities',
    source: 'Generated',
    lecture: 'Lecture 1 · Basic identities',
    added: 'Sat 13 Nov',
    sent: 'Sent Sat 16:10',
  },
];

export const getDocumentsForClass = (classId: string): DocumentDemo[] =>
  DEMO_DOCUMENTS.filter((doc) => doc.classId === classId);
