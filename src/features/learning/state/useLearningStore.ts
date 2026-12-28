import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { totalDays, units, type Profile } from '../data/curriculum'

export { lessons, totalDays, units } from '../data/curriculum'
export type { Lesson, Unit, Profile } from '../data/curriculum'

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
