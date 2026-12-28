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

export const units: Unit[] = [
  {
    id: 1,
    title: 'Nouns and articles',
    description: 'Meet the words that name people, places, things, and ideas.',
    color: 'coral',
    days: [1, 2, 3, 4, 5],
  },
  {
    id: 2,
    title: 'Noun details and pronouns',
    description: 'Learn noun groups, quantifiers, and pronouns.',
    color: 'violet',
    days: [6, 7, 8, 9, 10],
  },
  {
    id: 3,
    title: 'Present and past tenses',
    description: 'Build useful sentences about now and the past.',
    color: 'blue',
    days: [11, 12, 13, 14, 15],
  },
  {
    id: 4,
    title: 'Perfect and continuous tenses',
    description: 'Connect actions across time with more verb forms.',
    color: 'amber',
    days: [16, 17, 18, 19, 20],
  },
  {
    id: 5,
    title: 'Future forms and adjectives',
    description: 'Talk about future plans and describe things clearly.',
    color: 'pink',
    days: [21, 22, 23, 24, 25],
  },
  {
    id: 6,
    title: 'Adverbs, prepositions, and conjunctions',
    description: 'Add detail, place words, and connect your ideas.',
    color: 'mint',
    days: [26, 27, 28, 29, 30],
  },
  {
    id: 7,
    title: 'Clauses and connections',
    description: 'Use condition, purpose, result, and comparison clauses.',
    color: 'lavender',
    days: [31, 32, 33, 34, 35],
  },
]

export const totalDays = units.reduce((total, unit) => total + unit.days.length, 0)

export const lessons: Record<number, Lesson> = {
  1: {
    title: 'Why grammar has parts',
    focus: 'Start the series by learning why words have different jobs in English.',
    example: 'A noun names something; a verb tells what it does.',
    question: 'What do parts of speech describe?',
    options: ['The jobs words do in a sentence', 'How long a paragraph is', 'The spelling of every word'],
    answer: 'The jobs words do in a sentence',
  },
  2: {
    title: 'Types of nouns',
    focus: 'Nouns name people, places, things, and ideas. Some are common; some are proper names.',
    example: 'The teacher visited Mandalay.',
    question: 'Which word is a proper noun?',
    options: ['teacher', 'visited', 'Mandalay'],
    answer: 'Mandalay',
  },
  3: {
    title: 'Articles: a, an, and the',
    focus: 'Use a or an for one non-specific item, and the for a specific one.',
    example: 'She ate an apple and saved the seed.',
    question: 'Choose the correct article: ___ orange.',
    options: ['A', 'An', 'The a'],
    answer: 'An',
  },
  4: {
    title: 'Singular, plural, and collective nouns',
    focus: 'Nouns can name one thing, more than one, or a group.',
    example: 'One bird flew over the flock.',
    question: 'Which word names a group?',
    options: ['one', 'bird', 'flock'],
    answer: 'flock',
  },
  5: {
    title: 'Countable and compound nouns',
    focus: 'Some nouns can be counted; others are measured. Compound nouns combine words.',
    example: 'We packed two lunch boxes and some water.',
    question: 'Which is usually an uncountable noun?',
    options: ['water', 'boxes', 'apples'],
    answer: 'water',
  },
  6: {
    title: 'Concrete nouns, abstract nouns, and some/any',
    focus: 'Concrete nouns can be sensed; abstract nouns name ideas or feelings. Some and any describe amounts.',
    example: 'She felt happiness and saw some flowers.',
    question: 'Which word is an abstract noun?',
    options: ['flowers', 'happiness', 'saw'],
    answer: 'happiness',
  },
  7: {
    title: 'Quantifiers: many, much, few, and little',
    focus: 'Choose a quantifier that fits whether a noun is countable or uncountable.',
    example: 'How many books do you have?',
    question: 'Choose the correct word: How ___ books?',
    options: ['much', 'many', 'little'],
    answer: 'many',
  },
  8: {
    title: 'Pronouns and possessives',
    focus: 'Pronouns replace nouns. Possessive forms show who something belongs to.',
    example: 'This is my bag. The blue one is mine.',
    question: 'Choose the possessive pronoun: The blue bag is ___.',
    options: ['my', 'mine', 'me'],
    answer: 'mine',
  },
  9: {
    title: 'Pronoun practice and demonstratives',
    focus: 'Use this and these for things nearby; use that and those for things farther away.',
    example: 'This is my book; those are yours.',
    question: 'Which demonstrative points to one nearby item?',
    options: ['those', 'that', 'this'],
    answer: 'this',
  },
  10: {
    title: 'Verb types and tense basics',
    focus: 'Verbs show actions or states, and their forms help place an event in time.',
    example: 'They sing now and sang yesterday.',
    question: 'Which word is an action verb?',
    options: ['blue', 'sing', 'gently'],
    answer: 'sing',
  },
  11: {
    title: 'Verb forms and subject–verb agreement',
    focus: 'Use the right verb form for the subject. In the present simple, he, she, and it usually take -s.',
    example: 'She walks to class each day.',
    question: 'Choose the correct form: She ___ every morning.',
    options: ['walk', 'walks', 'walking'],
    answer: 'walks',
  },
  12: {
    title: 'Present simple: forms and uses',
    focus: 'Use the present simple for habits, routines, and facts.',
    example: 'He studies English every evening.',
    question: 'Which sentence describes a routine?',
    options: ['He is studying now.', 'He studies every evening.', 'He studied yesterday.'],
    answer: 'He studies every evening.',
  },
  13: {
    title: 'Past simple: forms and uses',
    focus: 'Use the past simple for actions that finished in the past.',
    example: 'We visited the market yesterday.',
    question: 'Choose the correct form: We ___ home late last night.',
    options: ['come', 'came', 'are coming'],
    answer: 'came',
  },
  14: {
    title: 'Present perfect',
    focus: 'Use have or has with a past participle for experiences or actions connected to now.',
    example: 'They have finished their homework.',
    question: 'Choose the correct form: She ___ visited Bagan.',
    options: ['has', 'have', 'having'],
    answer: 'has',
  },
  15: {
    title: 'Past perfect and present continuous',
    focus: 'The past perfect shows an earlier past action; the present continuous describes what is happening now.',
    example: 'She had left before I arrived. Now she is walking home.',
    question: 'Which phrase shows an action that happened before another past action?',
    options: ['had left', 'is walking', 'arrived'],
    answer: 'had left',
  },
  16: {
    title: 'Continuous tenses in context',
    focus: 'Use continuous forms for actions in progress at a particular time.',
    example: 'At eight last night, I was reading.',
    question: 'Choose the past continuous form: I ___ dinner at seven.',
    options: ['cook', 'was cooking', 'have cooked'],
    answer: 'was cooking',
  },
  17: {
    title: 'Future plans: will and going to',
    focus: 'Use will for decisions or predictions and going to for plans or clear evidence.',
    example: 'I am going to study after dinner.',
    question: 'Which sentence clearly describes a plan?',
    options: ['I studied after dinner.', 'I am going to study after dinner.', 'I study every night.'],
    answer: 'I am going to study after dinner.',
  },
  18: {
    title: 'Future choices and modal verbs',
    focus: 'Modal verbs express ideas such as ability, advice, permission, and necessity.',
    example: 'You must wear a seat belt.',
    question: 'Which modal expresses necessity?',
    options: ['might', 'must', 'could'],
    answer: 'must',
  },
  19: {
    title: 'Future perfect and future continuous',
    focus: 'Use future perfect for an action finished by a future time and future continuous for one in progress.',
    example: 'By Friday, I will have finished the book.',
    question: 'Which phrase is future perfect?',
    options: ['will finish', 'will be finishing', 'will have finished'],
    answer: 'will have finished',
  },
  20: {
    title: 'Perfect continuous tenses',
    focus: 'Perfect continuous forms emphasize how long an action has continued.',
    example: 'She has been working here for two years.',
    question: 'Which phrase is present perfect continuous?',
    options: ['worked here', 'has been working', 'will work'],
    answer: 'has been working',
  },
  21: {
    title: 'Future perfect continuous',
    focus: 'Use will have been plus an -ing verb to show duration up to a future point.',
    example: 'By June, I will have been teaching for ten years.',
    question: 'Choose the future perfect continuous form.',
    options: ['will teach', 'will be teaching', 'will have been teaching'],
    answer: 'will have been teaching',
  },
  22: {
    title: 'Types of adjectives',
    focus: 'Adjectives describe or identify nouns and pronouns.',
    example: 'A quiet garden stood behind the house.',
    question: 'Which word describes the garden?',
    options: ['quiet', 'garden', 'behind'],
    answer: 'quiet',
  },
  23: {
    title: 'Comparative and superlative adjectives',
    focus: 'Use comparative forms to compare two things and superlative forms for a group.',
    example: 'This is the tallest tree in the park.',
    question: 'Which word is the superlative form?',
    options: ['tall', 'taller', 'tallest'],
    answer: 'tallest',
  },
  24: {
    title: 'Types of adverbs',
    focus: 'Adverbs can describe how, when, where, or how often something happens.',
    example: 'The children played happily.',
    question: 'Which word tells how they played?',
    options: ['children', 'played', 'happily'],
    answer: 'happily',
  },
  25: {
    title: 'Prepositions of movement',
    focus: 'Prepositions show relationships such as direction, place, and time.',
    example: 'The runner moved across the bridge.',
    question: 'Which word shows movement from one side to another?',
    options: ['runner', 'across', 'bridge'],
    answer: 'across',
  },
  26: {
    title: 'Prepositions of place and time',
    focus: 'Choose prepositions that show where or when something happens.',
    example: 'We meet at the station at six.',
    question: 'Choose the usual preposition: The train leaves ___ six.',
    options: ['at', 'on', 'in'],
    answer: 'at',
  },
  27: {
    title: 'Conjunctions and coordinating words',
    focus: 'Conjunctions join words, phrases, and clauses. FANBOYS are coordinating conjunctions.',
    example: 'I wanted to go, but it was raining.',
    question: 'Which conjunction shows contrast?',
    options: ['and', 'but', 'or'],
    answer: 'but',
  },
  28: {
    title: 'Correlative conjunctions',
    focus: 'Correlative conjunctions work in pairs, such as either…or and neither…nor.',
    example: 'You can choose either tea or coffee.',
    question: 'Complete the pair: Either we walk ___ take the bus.',
    options: ['and', 'or', 'because'],
    answer: 'or',
  },
  29: {
    title: 'Subordinating conjunctions and time clauses',
    focus: 'A subordinating conjunction connects a dependent clause to a main clause.',
    example: 'Call me when you arrive.',
    question: 'Which word introduces the time clause?',
    options: ['Call', 'when', 'arrive'],
    answer: 'when',
  },
  30: {
    title: 'Contrast and conditional clauses',
    focus: 'Use although to show contrast and if to introduce a condition.',
    example: 'Although it rained, we went for a walk.',
    question: 'Which word introduces a contrast?',
    options: ['although', 'we', 'walk'],
    answer: 'although',
  },
  31: {
    title: 'Conditionals',
    focus: 'Conditional sentences connect a condition with its possible or imagined result.',
    example: 'If it rains, we will stay inside.',
    question: 'Which word introduces the condition?',
    options: ['rains', 'if', 'inside'],
    answer: 'if',
  },
  32: {
    title: 'Clauses of manner and reason',
    focus: 'Some subordinating conjunctions explain how or why something happens.',
    example: 'We stayed inside because it was raining.',
    question: 'Which word gives the reason?',
    options: ['inside', 'because', 'raining'],
    answer: 'because',
  },
  33: {
    title: 'Clauses of purpose',
    focus: 'Use a purpose clause to explain why someone does something.',
    example: 'She left early to catch the train.',
    question: 'Which phrase explains the purpose?',
    options: ['She left', 'early', 'to catch the train'],
    answer: 'to catch the train',
  },
  34: {
    title: 'Clauses of result and place',
    focus: 'Conjunctions can show the result of an action or identify where it happens.',
    example: 'It was late, so we went home.',
    question: 'Which word introduces the result?',
    options: ['late', 'so', 'home'],
    answer: 'so',
  },
  35: {
    title: 'Clauses of comparison',
    focus: 'Comparison clauses show how two people, places, or things are alike or different.',
    example: 'This bag is as light as that one.',
    question: 'Which phrase makes a comparison?',
    options: ['as light as', 'this bag', 'that one'],
    answer: 'as light as',
  },
}

type LearningState = {
  completedDays: number[]
  watchedVideos: string[]
  passedUnits: number[]
  profile: Profile | null
  completeDay: (day: number) => void
  markVideoWatched: (videoId: string) => void
  passUnit: (unitId: number) => void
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
      watchedVideos: [],
      passedUnits: [],
      profile: null,
      completeDay: (day) =>
        set((state) => {
          if (day < 1 || day > totalDays || state.completedDays.includes(day)) {
            return state
          }
          if (day > 1 && !state.completedDays.includes(day - 1)) {
            return state
          }
          const startsUnit = day > 1 && (day - 1) % 5 === 0
          const previousUnitId = (day - 1) / 5
          if (startsUnit && !state.passedUnits.includes(previousUnitId)) {
            return state
          }
          return { completedDays: [...state.completedDays, day] }
        }),
      markVideoWatched: (videoId) =>
        set((state) =>
          state.watchedVideos.includes(videoId)
            ? state
            : { watchedVideos: [...state.watchedVideos, videoId] },
        ),
      passUnit: (unitId) =>
        set((state) => {
          const unit = units.find((item) => item.id === unitId)
          if (!unit || state.passedUnits.includes(unitId)) return state
          if (!unit.days.every((day) => state.completedDays.includes(day))) return state
          if (unitId > 1 && !state.passedUnits.includes(unitId - 1)) return state
          return { passedUnits: [...state.passedUnits, unitId] }
        }),
      saveProfile: (profile) => set({ profile }),
      resetProgress: () => set({ completedDays: [], watchedVideos: [], passedUnits: [] }),
    }),
    { name: 'lily-learning-english', storage: lilyLearningStorage },
  ),
)
