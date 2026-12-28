import { CalendarDays, GraduationCap, Zap } from 'lucide-react'

type ProgressOverviewProps = {
  completedLessons: number
  totalLessons: number
}

export function ProgressOverview({ completedLessons, totalLessons }: ProgressOverviewProps) {
  const progress = Math.min((completedLessons / totalLessons) * 100, 100)

  return (
    <section className="overview content-width" aria-label="Your learning progress">
      <div className="overview-card progress-card">
        <div className="progress-topline">
          <div className="overview-icon purple-icon"><GraduationCap size={19} /></div>
          <span className="overview-label">YOUR LEARNING PATH</span>
          <span className="level-tag">{completedLessons === 0 ? 'New learner' : 'On your way'}</span>
        </div>
        <div className="progress-copy">
          <strong>{completedLessons}<span> / {totalLessons} lessons</span></strong>
          <span>{Math.round(progress)}% complete</span>
        </div>
        <div className="progress-track" role="progressbar" aria-label="Course completion" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}>
          <span style={{ width: `${progress}%` }} />
        </div>
        <span className="progress-footnote">{completedLessons === 0 ? 'Every expert starts somewhere.' : `${totalLessons - completedLessons} little steps left. You’ve got this.`}</span>
      </div>
      <div className="overview-card stat-card">
        <div className="overview-icon yellow-icon"><Zap size={18} fill="currentColor" /></div>
        <div className="stat-content">
          <span className="overview-label">TOTAL XP</span>
          <strong>{completedLessons * 100}<small> XP</small></strong>
          <span className="stat-hint">Earn 100 XP for every lesson you complete</span>
        </div>
      </div>
      <div className="overview-card stat-card streak-card">
        <div className="overview-icon peach-icon"><CalendarDays size={18} /></div>
        <div className="stat-content">
          <span className="overview-label">LESSONS COMPLETED</span>
          <strong>{completedLessons}<small> {completedLessons === 1 ? 'lesson' : 'lessons'}</small></strong>
          <span className="stat-hint">{completedLessons ? 'Lovely work. Keep going at your pace!' : 'A little practice goes a long way'}</span>
        </div>
      </div>
    </section>
  )
}
