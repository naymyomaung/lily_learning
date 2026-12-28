import { units } from '../data/curriculum'

export function getLessonNumber(day: number) {
  const unit = units.find((candidate) => candidate.days.includes(day))
  if (!unit) throw new Error(`Lesson ${day} is not assigned to a unit`)
  return `${unit.id}.${unit.days.indexOf(day) + 1}`
}
