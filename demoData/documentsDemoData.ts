export type DocumentSource = 'Generated' | 'Uploaded';

export type DocumentDemo = {
  id: string;
  name: string;
  source: DocumentSource;
  lecture: string;
  added: string;
  sent: string;
};

export const DEMO_DOCUMENTS: DocumentDemo[] = [
  {
    id: '8',
    name: 'Summary · Factorisation review',
    source: 'Uploaded',
    lecture: 'Lecture 5 · Perfect squares',
    added: 'Tue 16 Nov',
    sent: 'Not sent',
  },
  {
    id: '1',
    name: 'Formula sheet · Splitting the middle term',
    source: 'Generated',
    lecture: 'Lecture 4 · Factorisation',
    added: 'Mon 15 Nov',
    sent: 'Sent Mon 8:30',
  },
  {
    id: '2',
    name: 'Worksheet · Perfect squares',
    source: 'Uploaded',
    lecture: 'Lecture 5 · Perfect squares',
    added: 'Sun 14 Nov',
    sent: 'Sent Sun 9:15',
  },
  {
    id: '3',
    name: 'Quiz · Difference of squares',
    source: 'Generated',
    lecture: 'Lecture 3 · Difference of squares',
    added: 'Sat 13 Nov',
    sent: 'Not sent',
  },
  {
    id: '4',
    name: 'Notes · Common factors',
    source: 'Uploaded',
    lecture: 'Lecture 2 · Common factors',
    added: 'Fri 12 Nov',
    sent: 'Sent Fri 16:40',
  },
  {
    id: '5',
    name: 'Practice set · Factors & multiples',
    source: 'Generated',
    lecture: 'Lecture 1 · Factors & multiples',
    added: 'Thu 11 Nov',
    sent: 'Sent Thu 11:05',
  },
  {
    id: '6',
    name: 'Exit ticket · Word problems',
    source: 'Uploaded',
    lecture: 'Lecture 5 · Word problems',
    added: 'Wed 10 Nov',
    sent: 'Sent Wed 14:20',
  },
  {
    id: '7',
    name: 'Handout · Algebra identities',
    source: 'Generated',
    lecture: 'Lecture 4 · Factorisation',
    added: 'Tue 9 Nov',
    sent: 'Not sent',
  },
];
