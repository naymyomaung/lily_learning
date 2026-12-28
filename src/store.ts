import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

export type Lesson = {
  title: string
  focus: string
  example: string
  question: string
  options: string[]
  answer: string
}

export type Unit = {
  id: number
  title: string
  description: string
  color: string
  days: number[]
}

export type Profile = {
  name: string
  email: string
  goal: string
}

export const englishGrammarPlaylist = {
  id: 'PLOGT_gUcg1Yktlfye6XEEOGxTWYgp6_fZ',
  title: 'Basic Grammar Series: 8 Parts of Speech',
  thumbnailId: 'XflbmaKVn8A',
}

export const units: Unit[] = [
  {
    id: 1,
    title: 'Grammar foundations',
    description: 'Meet the building blocks of clear English.',
    color: 'coral',
    days: [1, 2, 3, 4, 5],
  },
  {
    id: 2,
    title: 'More than words',
    description: 'Discover how words connect and add meaning.',
    color: 'violet',
    days: [6, 7, 8, 9, 10],
  },
  {
    id: 3,
    title: 'Build a sentence',
    description: 'Put words in order and make your meaning clear.',
    color: 'blue',
    days: [11, 12, 13, 14, 15],
  },
  {
    id: 4,
    title: 'Talk about time',
    description: 'Use English tenses for yesterday, today, and tomorrow.',
    color: 'amber',
    days: [16, 17, 18, 19, 20],
  },
  {
    id: 5,
    title: 'Ask and answer',
    description: 'Make questions and keep a conversation going.',
    color: 'pink',
    days: [21, 22, 23, 24, 25],
  },
  {
    id: 6,
    title: 'Everyday English',
    description: 'Grow your vocabulary and understand natural speech.',
    color: 'mint',
    days: [26, 27, 28, 29, 30],
  },
  {
    id: 7,
    title: 'Speak and write',
    description: 'Bring your new skills together with confidence.',
    color: 'lavender',
    days: [31, 32, 33, 34, 35],
  },
]

export const totalDays = units.reduce((total, unit) => total + unit.days.length, 0)

export const lessons: Record<number, Lesson> = {
  1: {
    title: 'The eight parts of speech',
    focus: 'English words have different jobs. This playlist introduces the eight parts of speech.',
    example: 'The curious student reads quietly.',
    question: 'How many traditional parts of speech are there?',
    options: ['Six', 'Eight', 'Ten'],
    answer: 'Eight',
  },
  2: {
    title: 'Meet nouns',
    focus: 'Nouns name people, places, things, and ideas.',
    example: 'The teacher smiled.',
    question: 'Which word is the noun?',
    options: ['The', 'teacher', 'smiled'],
    answer: 'teacher',
  },
  3: {
    title: 'Use pronouns',
    focus: 'Pronouns take the place of nouns so we do not have to repeat names.',
    example: 'Lina is ready. She is waiting.',
    question: 'Which word is a pronoun?',
    options: ['Lina', 'ready', 'She'],
    answer: 'She',
  },
  4: {
    title: 'Action words: verbs',
    focus: 'Verbs tell us what someone does or what something is.',
    example: 'The birds fly south.',
    question: 'Which word is the action verb?',
    options: ['birds', 'fly', 'south'],
    answer: 'fly',
  },
  5: {
    title: 'Describe with adjectives',
    focus: 'Adjectives describe nouns and give us more detail.',
    example: 'A bright moon lit the sky.',
    question: 'Which word describes the moon?',
    options: ['bright', 'moon', 'sky'],
    answer: 'bright',
  },
  6: {
    title: 'Add detail with adverbs',
    focus: 'Adverbs can describe how, when, or where an action happens.',
    example: 'She reads quietly.',
    question: 'How does she read?',
    options: ['She', 'reads', 'quietly'],
    answer: 'quietly',
  },
  7: {
    title: 'Show relationships with prepositions',
    focus: 'Prepositions show how a noun relates to another word, often by place or time.',
    example: 'The book is under the desk.',
    question: 'Which word shows where the book is?',
    options: ['book', 'under', 'desk'],
    answer: 'under',
  },
  8: {
    title: 'Join ideas with conjunctions',
    focus: 'Conjunctions join words or ideas.',
    example: 'I like tea and coffee.',
    question: 'Which word joins the two things?',
    options: ['like', 'and', 'coffee'],
    answer: 'and',
  },
  9: {
    title: 'Express a reaction',
    focus: 'Interjections express a sudden feeling or reaction.',
    example: 'Wow! What a view.',
    question: 'Which word expresses a reaction?',
    options: ['Wow', 'what', 'view'],
    answer: 'Wow',
  },
  10: {
    title: 'Parts of speech review',
    focus: 'Identify the job each word does to understand a whole sentence.',
    example: 'Our new neighbor sings beautifully.',
    question: 'Which word names a person?',
    options: ['new', 'neighbor', 'beautifully'],
    answer: 'neighbor',
  },
  11: {
    title: 'Find the subject and predicate',
    focus: 'A subject tells who or what the sentence is about. A predicate tells what happens.',
    example: 'The little dog / barked loudly.',
    question: 'What is the subject?',
    options: ['The little dog', 'barked loudly', 'loudly'],
    answer: 'The little dog',
  },
  12: {
    title: 'Put words in order',
    focus: 'A clear English sentence usually puts the subject before the verb.',
    example: 'She speaks English every day.',
    question: 'Which sentence has natural word order?',
    options: ['Speaks she English.', 'She speaks English.', 'English she speaks every.'],
    answer: 'She speaks English.',
  },
  13: {
    title: 'Find the object',
    focus: 'An object receives the action of a verb.',
    example: 'Mia bought a notebook.',
    question: 'What did Mia buy?',
    options: ['Mia', 'bought', 'a notebook'],
    answer: 'a notebook',
  },
  14: {
    title: 'Match subjects and verbs',
    focus: 'In the present simple, the verb usually adds -s with he, she, or it.',
    example: 'He walks to class.',
    question: 'Choose the correct verb: She ___ to school.',
    options: ['walk', 'walks', 'walking'],
    answer: 'walks',
  },
  15: {
    title: 'Capitals and punctuation',
    focus: 'Capital letters and punctuation help readers understand your sentences.',
    example: 'The class starts at nine.',
    question: 'Which mark usually ends a statement?',
    options: ['A comma', 'A full stop', 'A question mark'],
    answer: 'A full stop',
  },
  16: {
    title: 'Present simple for routines',
    focus: 'Use the present simple for routines and facts.',
    example: 'I read every night.',
    question: 'Which sentence describes a routine?',
    options: ['I read every night.', 'I am reading now.', 'I read yesterday.'],
    answer: 'I read every night.',
  },
  17: {
    title: 'Present continuous for now',
    focus: 'Use am, is, or are plus an -ing verb for an action happening now.',
    example: 'They are studying now.',
    question: 'Which sentence describes an action happening now?',
    options: ['They study on Mondays.', 'They are studying now.', 'They studied yesterday.'],
    answer: 'They are studying now.',
  },
  18: {
    title: 'Talk about the past',
    focus: 'Use the past simple for finished actions in the past.',
    example: 'We visited the museum yesterday.',
    question: 'Which word completes the sentence? We ___ the museum yesterday.',
    options: ['visit', 'visited', 'are visiting'],
    answer: 'visited',
  },
  19: {
    title: 'Talk about the future',
    focus: 'Use will or going to to talk about the future.',
    example: 'I am going to call my friend.',
    question: 'Which sentence describes a future plan?',
    options: ['I called my friend.', 'I call my friend every day.', 'I am going to call my friend.'],
    answer: 'I am going to call my friend.',
  },
  20: {
    title: 'Choose the right tense',
    focus: 'Look for time clues to choose the tense that fits your meaning.',
    example: 'She usually takes the bus.',
    question: 'Which tense best describes a regular routine?',
    options: ['Present simple', 'Present continuous', 'Past simple'],
    answer: 'Present simple',
  },
  21: {
    title: 'Ask yes-or-no questions',
    focus: 'Use do or does to make many present-simple yes-or-no questions.',
    example: 'Do you like music?',
    question: 'Choose the correct question: ___ they play tennis?',
    options: ['Do', 'Does', 'Are'],
    answer: 'Do',
  },
  22: {
    title: 'Ask for information',
    focus: 'Question words help you ask for specific information.',
    example: 'Where do you live?',
    question: 'Which question word asks about a place?',
    options: ['Who', 'Where', 'When'],
    answer: 'Where',
  },
  23: {
    title: 'Make negative sentences',
    focus: 'Use do not or does not to make present-simple negatives.',
    example: 'He does not like coffee.',
    question: 'Choose the correct negative: She ___ eat meat.',
    options: ["don't", "doesn't", "isn't"],
    answer: "doesn't",
  },
  24: {
    title: 'Greet and introduce yourself',
    focus: 'A friendly greeting and introduction are a great way to start a conversation.',
    example: '“Nice to meet you.” “Nice to meet you too.”',
    question: 'What is a friendly reply to “Nice to meet you”?',
    options: ['Nice to meet you too.', 'Where are you going?', 'I am not sure.'],
    answer: 'Nice to meet you too.',
  },
  25: {
    title: 'Make polite requests',
    focus: 'Could you…? and Would you…? make requests sound polite.',
    example: 'Could you open the window, please?',
    question: 'Which is a polite request?',
    options: ['Open the window now.', 'Could you open the window, please?', 'You open window.'],
    answer: 'Could you open the window, please?',
  },
  26: {
    title: 'Everyday vocabulary',
    focus: 'Learn words in everyday contexts so they are easier to remember and use.',
    example: 'The train arrives at the station.',
    question: 'Where does a train usually arrive?',
    options: ['At a station', 'In a kitchen', 'On a pillow'],
    answer: 'At a station',
  },
  27: {
    title: 'Natural word partners',
    focus: 'Some words often appear together. Learning these collocations makes English sound natural.',
    example: 'Let’s make a decision.',
    question: 'Which phrase is the natural collocation?',
    options: ['do a decision', 'make a decision', 'take a decisioning'],
    answer: 'make a decision',
  },
  28: {
    title: 'Useful phrasal verbs',
    focus: 'Phrasal verbs combine a verb with a short word to create a new meaning.',
    example: 'I look after my little brother.',
    question: 'What does “look after” mean here?',
    options: ['Take care of', 'Search for', 'Look at'],
    answer: 'Take care of',
  },
  29: {
    title: 'Practice word stress',
    focus: 'In spoken English, one syllable in a word often sounds stronger than the others.',
    example: 'TA-ble',
    question: 'Which syllable is stressed in “table”?',
    options: ['The first syllable', 'The second syllable', 'Both equally'],
    answer: 'The first syllable',
  },
  30: {
    title: 'Listen for key details',
    focus: 'When listening, focus on key details such as names, times, and places.',
    example: 'Listen for the words that answer who, when, and where.',
    question: 'What is useful to listen for?',
    options: ['Every sound at once', 'Key details', 'Only the last word'],
    answer: 'Key details',
  },
  31: {
    title: 'Link your ideas',
    focus: 'Link ideas with words such as and, but, and because.',
    example: 'I stayed home because it was raining.',
    question: 'Which word gives the reason?',
    options: ['stayed', 'because', 'raining'],
    answer: 'because',
  },
  32: {
    title: 'Write a clear paragraph',
    focus: 'A paragraph develops one main idea, often introduced by a topic sentence.',
    example: 'My neighborhood is a lovely place to live.',
    question: 'What does a topic sentence usually introduce?',
    options: ['The paragraph’s main idea', 'A list of unrelated words', 'The writer’s signature'],
    answer: 'The paragraph’s main idea',
  },
  33: {
    title: 'Write a friendly email',
    focus: 'A clear email has a greeting, a message, and a polite closing.',
    example: 'Dear Ms. Lee,',
    question: 'Which is a suitable formal email greeting?',
    options: ['Dear Ms. Lee,', 'Hey you!!!', 'Later,'],
    answer: 'Dear Ms. Lee,',
  },
  34: {
    title: 'Practice speaking',
    focus: 'Practice introducing yourself with complete sentences and a friendly tone.',
    example: 'I’m Ana, and I’m learning English.',
    question: 'Which is a clear self-introduction?',
    options: ['I Ana learning.', 'I’m Ana, and I’m learning English.', 'Ana English learn.'],
    answer: 'I’m Ana, and I’m learning English.',
  },
  35: {
    title: 'Your English challenge',
    focus: 'Bring your grammar, vocabulary, and speaking practice together in one final challenge.',
    example: 'Introduce yourself and share one thing you enjoy.',
    question: 'Which sentence is a complete introduction?',
    options: ['My name Ana.', 'My name is Ana, and I enjoy reading.', 'Enjoy reading Ana.'],
    answer: 'My name is Ana, and I enjoy reading.',
  },
}

type LearningState = {
  completedDays: number[]
  watchedClasses: string[]
  profile: Profile | null
  completeDay: (day: number) => void
  markClassWatched: (playlistId: string) => void
  saveProfile: (profile: Profile) => void
  resetProgress: () => void
}

const legacyStorageKey = 'technortal-english-learning'
const lilyLearningStorage = createJSONStorage<LearningState>(() => ({
  getItem: (name) => {
    const current = localStorage.getItem(name)
    if (current !== null) return current
    const legacy = localStorage.getItem(legacyStorageKey)
    if (legacy !== null) {
      localStorage.setItem(name, legacy)
      localStorage.removeItem(legacyStorageKey)
    }
    return legacy
  },
  setItem: (name, value) => localStorage.setItem(name, value),
  removeItem: (name) => {
    localStorage.removeItem(name)
    localStorage.removeItem(legacyStorageKey)
  },
}))

export const useLearningStore = create<LearningState>()(
  persist(
    (set) => ({
      completedDays: [],
      watchedClasses: [],
      profile: null,
      completeDay: (day) =>
        set((state) => {
          if (day < 1 || day > totalDays || state.completedDays.includes(day)) {
            return state
          }
          if (day > 1 && !state.completedDays.includes(day - 1)) {
            return state
          }
          return { completedDays: [...state.completedDays, day] }
        }),
      markClassWatched: (playlistId) =>
        set((state) =>
          state.watchedClasses.includes(playlistId)
            ? state
            : { watchedClasses: [...state.watchedClasses, playlistId] },
        ),
      saveProfile: (profile) => set({ profile }),
      resetProgress: () => set({ completedDays: [], watchedClasses: [] }),
    }),
    { name: 'lily-learning-english', storage: lilyLearningStorage },
  ),
)
