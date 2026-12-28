import { ArrowRight, CalendarDays, Languages } from 'lucide-react'

type TodayBannerProps = {
  pendingExamUnitId: number | null
  completedLessons: number
  totalLessons: number
  nextLessonNumber: string
  onStart: () => void
}

export function TodayBanner({
  pendingExamUnitId,
  completedLessons,
  totalLessons,
  nextLessonNumber,
  onStart,
}: TodayBannerProps) {
  const message = pendingExamUnitId
    ? `Finish Unit ${pendingExamUnitId} with its exam`
    : completedLessons === 0
      ? 'Start with the grammar series'
      : completedLessons === totalLessons
        ? 'Revisit a lesson and keep your skills fresh'
        : `Pick up where you left off: Lesson ${nextLessonNumber}`

  return (
    <section className="today-banner content-width" id="today">
      <div className="banner-icon"><Languages size={23} /></div>
      <div className="banner-copy">
        <span>YOUR NEXT CHAPTER</span>
        <strong>{message}</strong>
        <small><CalendarDays size={14} /> {pendingExamUnitId ? 'Pass the exam to unlock your next chapter' : 'A welcoming, hands-on lesson is waiting for you'}</small>
      </div>
      <button className="banner-button" onClick={onStart}>{pendingExamUnitId ? 'Take exam' : completedLessons === 0 ? 'Start learning' : 'Continue learning'} <ArrowRight size={17} /></button>
    </section>
  )
}
