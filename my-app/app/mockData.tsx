


export interface FatwaDetailed {
  question: string;
  answer: string;
  createdDate: string;
  answeredBy: string;
  baseCategory: string;
  subCategory: string;
  dateAnswered: string
}


export interface FatwaSummarised {
  id: number;
  question: string;
  answer: string;
  createdDate: string;
  dateAnswered: string;
  answeredBy: string;
}


export const sampleQuestions: string[] = [
  "Is it permissible to combine prayers while travelling?",
  "Does touching one's spouse invalidate wudu?",
  "Can I pray wearing shoes?",
  "Is my fast valid if I accidentally ate after Fajr?",
  "Can I recite the Qur'an from my phone without wudu?",
  "Who is eligible to receive zakah?",
  "Does laughing during prayer invalidate the salah?",
  "Can I shorten my prayers while travelling?",
  "What should I do if I miss the Witr prayer?",
  "Is it permissible to wipe over socks for wudu?",
  "How should I make up missed fasts from Ramadan?",
  "Can zakah be given to family members?",
  "What are the conditions for a valid nikah?",
  "Is it permissible to pray Tahajjud every night?",
  "What breaks wudu?",
  "How should I perform ghusl correctly?",
  "Is it permissible to combine intentions for voluntary fasts?",
  "Can I make dua in my own language during salah?",
  "What should I do if I forget a pillar of the prayer?",
  "How should Eid prayer be performed?"
];

export const fatwas: FatwaSummarised[] = [
  {
    id: 1,
    question: "Does touching a dog invalidate wudu?",
    answer:
      "Touching a dog does not invalidate wudu. However, if its saliva comes into contact with one's body or clothing, it should be washed.",
    createdDate: "2026-12-20T10:30:00Z",
    answeredBy: "Ustadh Abu Fajr",
    dateAnswered: "2020-01-01"

  },
  {
    id: 2,
    question: "Can I pray voluntary prayers after Asr?",
    answer:
      "Voluntary prayers should generally not be performed after Asr until sunset, except for prayers that have a specific reason.",
    createdDate: "2026-12-21T14:15:00Z",
    answeredBy: "Ustadh Abu Sulayman",
    dateAnswered: "2020-01-01"
  },
  {
    id: 3,
    question: "What should a person do if they forget a rak'ah in prayer?",
    answer:
      "If a person forgets a rak'ah, they should complete their prayer according to the relevant rulings and perform sujud as-sahw where required.",
    createdDate: "2026-12-22T09:45:00Z",
    answeredBy: "Ustadh Abu Fajr",
    dateAnswered: "2020-01-01"
  },
  {
    id: 4,
    question: "Is it permissible to delay Zakah?",
    answer:
      "Zakah becomes obligatory when its conditions are met. It should be paid promptly, and delaying it without a valid reason is not permissible.",
    createdDate: "2026-12-23T11:20:00Z",
    answeredBy: "Ustadh Abu Sulayman",
    dateAnswered: "2020-01-01"
  },
  {
    id: 5,
    question: "Can a person make du'a in their own language during sujud?",
    answer:
      "There are differing scholarly discussions regarding making du'a in languages other than Arabic during prayer. A person should follow the guidance of the scholars they trust.",
    createdDate: "2026-12-24T16:00:00Z",
    answeredBy: "Ustadh Abu Fajr",
    dateAnswered: "2020-01-01"
  },
];