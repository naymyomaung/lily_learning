import { useState } from 'react'
import {
  Check,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Compass,
  Flag,
  Languages,
  LockKeyhole,
  Map,
  Play,
  Trophy,
  TreePine,
  List,
} from 'lucide-react'
import { getLessonNumber } from '../../features/learning/utils/lesson-number'
import { lessons, units } from '../../features/learning/data/curriculum'

type LearningPathProps = {
  completedDays: number[]
  passedUnits: number[]
  nextDay: number
  pendingExamUnitId: number | null
  onLessonClick: (day: number) => void
}

export function LearningPath({
  completedDays,
  passedUnits,
  nextDay,
  pendingExamUnitId,
  onLessonClick,
}: LearningPathProps) {
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map')
  const [expandedUnits, setExpandedUnits] = useState<number[]>([1, 2])

  const toggleUnit = (unitId: number) => {
    setExpandedUnits((current) =>
      current.includes(unitId)
        ? current.filter((id) => id !== unitId)
        : [...current, unitId],
    )
  }

  return (
    <section className="path-section content-width" id="path">
      <div className="section-heading">
        <div>
          <div className="eyebrow section-eyebrow"><span className="eyebrow-dash" /> YOUR ROADMAP</div>
          <h2>Thirty-five lessons. <span>One new skill.</span></h2>
          <p className="section-description">A practical path from English grammar basics to confident conversation and writing.</p>
        </div>
        <div className="view-switch" aria-label="Choose roadmap view">
          <button className={viewMode === 'map' ? 'selected' : ''} onClick={() => setViewMode('map')} aria-pressed={viewMode === 'map'}><Map size={15} /> Map</button>
          <button className={viewMode === 'list' ? 'selected' : ''} onClick={() => setViewMode('list')} aria-pressed={viewMode === 'list'}><List size={15} /> List</button>
        </div>
      </div>

      {viewMode === 'map' ? (
        <div className="map-experience">
          <div className="map-toolbar">
            <div className="map-guide"><Compass size={17} /><span><strong>Your course map</strong><small>Follow the trail, one lesson at a time</small></span></div>
            <div className="map-legend" aria-label="Map key">
              <span><i className="legend-current" /> Up next</span>
              <span><i className="legend-complete" /> Completed</span>
              <span><i className="legend-locked" /> Locked</span>
            </div>
          </div>
          <div className="map-roadmap" role="group" aria-label="35-lesson English learning road map">
            <div className="road-start"><span><Flag size={15} /> START HERE</span></div>
            {units.map((unit, unitIndex) => {
              const unitCompleted = unit.days.filter((day) => completedDays.includes(day)).length
              const unitAvailable = unit.id === 1 || passedUnits.includes(unit.id - 1)
              const unitExamPassed = passedUnits.includes(unit.id)
              const chapterRoute = unit.days.map((_, dayIndex) => {
                const x = dayIndex % 2 === 0 ? 53 : 47
                const y = (dayIndex + 0.5) * 96
                if (dayIndex === 0) return `M ${x} ${y}`
                const previousX = dayIndex % 2 === 0 ? 47 : 53
                const previousY = (dayIndex - 0.5) * 96
                const controlY = (previousY + y) / 2
                return `C ${previousX} ${controlY}, ${x} ${controlY}, ${x} ${y}`
              }).join(' ')

              return (
                <section className={`map-chapter ${unitAvailable ? 'chapter-available' : ''} ${unitExamPassed ? 'chapter-complete' : ''}`} key={unit.id}>
                  <div className="chapter-ribbon">
                    <span className="chapter-ribbon-icon">{unitExamPassed ? <Check size={18} /> : <Languages size={18} />}</span>
                    <span className="chapter-ribbon-copy">
                      <span>UNIT {unitIndex + 1} <i /> LESSONS {getLessonNumber(unit.days[0])}–{getLessonNumber(unit.days[unit.days.length - 1])}</span>
                      <strong>{unit.title}</strong>
                      <small>{unit.description}</small>
                    </span>
                    <span className="chapter-progress">{unitExamPassed ? 'DONE' : unitCompleted === unit.days.length ? 'EXAM' : `${unitCompleted} / ${unit.days.length}`}</span>
                  </div>
                  <div className="chapter-days">
                    <svg className="chapter-trail" viewBox={`0 0 100 ${unit.days.length * 96}`} preserveAspectRatio="none" aria-hidden="true">
                      <path className="trail-halo" d={chapterRoute} vectorEffect="non-scaling-stroke" />
                      <path className="trail-line" d={chapterRoute} vectorEffect="non-scaling-stroke" />
                    </svg>
                    {unit.days.map((day, dayIndex) => {
                      const isComplete = completedDays.includes(day)
                      const startsUnit = day > 1 && (day - 1) % 5 === 0
                      const requiredUnitId = (day - 1) / 5
                      const isUnlocked = (day === 1 || completedDays.includes(day - 1)) && (!startsUnit || passedUnits.includes(requiredUnitId))
                      const isCurrent = day === nextDay && !isComplete && !pendingExamUnitId
                      const state = isComplete ? 'complete' : isCurrent ? 'current' : isUnlocked ? 'ready' : 'locked'
                      const side = day % 2 === 0 ? 'left' : 'right'
                      const title = lessons[day].title
                      const lessonNumber = getLessonNumber(day)
                      const lockHint = startsUnit && completedDays.includes(day - 1)
                        ? `Pass Unit ${requiredUnitId} exam to continue`
                        : day > 1 ? `Complete Lesson ${getLessonNumber(day - 1)} to continue` : ''

                      return (
                        <button
                          className={`route-day route-${side} route-${state}`}
                          key={day}
                          onClick={() => onLessonClick(day)}
                          aria-label={`Lesson ${lessonNumber}: ${title}, ${isComplete ? 'completed' : isUnlocked ? 'ready to start' : 'locked'}`}
                        >
                          <span className="route-day-card">
                            <span className="route-day-meta"><span>LESSON {lessonNumber}</span><span>{isComplete ? 'DONE' : isCurrent ? 'YOUR NEXT STEP' : isUnlocked ? 'READY' : 'LOCKED'}</span></span>
                            <strong>{title}</strong>
                            <small>{isComplete ? 'A new skill in your toolkit' : isCurrent ? 'Tap to start this lesson' : isUnlocked ? 'Your next stop on the trail' : lockHint}</small>
                          </span>
                          <span className="route-stop" style={{ left: dayIndex % 2 === 0 ? '53%' : '47%' }}>{isComplete ? <Check size={16} /> : isUnlocked ? <Play size={14} fill="currentColor" /> : <span>{lessonNumber}</span>}</span>
                        </button>
                      )
                    })}
                  </div>
                </section>
              )
            })}
            <div className="road-finish"><span><Trophy size={18} /></span><strong>CONFIDENT ENGLISH SPEAKER</strong><small>THE FINISH LINE IS YOURS</small></div>
          </div>
          <div className="map-bottom-note"><TreePine size={15} /><span>Take the scenic route. Every stop makes you a little more confident.</span><span className="map-day-count">35 STOPS · 7 CHAPTERS</span></div>
        </div>
      ) : (
        <div className="unit-list list-view">
          {units.map((unit, unitIndex) => {
            const isExpanded = expandedUnits.includes(unit.id)
            const unitComplete = unit.days.filter((day) => completedDays.includes(day)).length
            const unitAvailable = unit.id === 1 || passedUnits.includes(unit.id - 1)
            const unitExamPassed = passedUnits.includes(unit.id)

            return (
              <article className={`unit-card ${isExpanded ? 'unit-expanded' : ''}`} key={unit.id}>
                <button className="unit-heading" onClick={() => toggleUnit(unit.id)} aria-expanded={isExpanded}>
                  <span className={`unit-number ${unitExamPassed ? 'unit-number-done' : ''}`}>
                    {unitExamPassed ? <Check size={17} /> : <span>{String(unitIndex + 1).padStart(2, '0')}</span>}
                  </span>
                  <span className="unit-heading-copy">
                    <span className="unit-kicker">LESSONS {getLessonNumber(unit.days[0])}–{getLessonNumber(unit.days[unit.days.length - 1])} <i /> UNIT {unitIndex + 1}</span>
                    <strong>{unit.title}</strong>
                    <span className="unit-description">{unit.description}</span>
                  </span>
                  <span className="unit-progress">{unitExamPassed ? 'Exam passed' : unitComplete === unit.days.length ? 'Exam required' : unitComplete > 0 ? `${unitComplete}/${unit.days.length} lessons` : unitAvailable ? 'Ready when you are' : 'Coming up'}</span>
                  <ChevronDown className={`unit-chevron ${isExpanded ? 'chevron-open' : ''}`} size={19} />
                </button>
                {isExpanded && (
                  <div className="day-list day-list-compact">
                    {unit.days.map((day) => {
                      const isComplete = completedDays.includes(day)
                      const startsUnit = day > 1 && (day - 1) % 5 === 0
                      const requiredUnitId = (day - 1) / 5
                      const isUnlocked = (day === 1 || completedDays.includes(day - 1)) && (!startsUnit || passedUnits.includes(requiredUnitId))
                      const isCurrent = day === nextDay && !isComplete && !pendingExamUnitId
                      const title = lessons[day].title
                      const lessonNumber = getLessonNumber(day)
                      const lockHint = startsUnit && completedDays.includes(day - 1)
                        ? `Pass Unit ${requiredUnitId} exam to unlock`
                        : day > 1 ? `Finish Lesson ${getLessonNumber(day - 1)} to unlock` : ''

                      return (
                        <button
                          className={`day-row ${isComplete ? 'day-complete' : ''} ${isCurrent ? 'day-current' : ''} ${!isUnlocked ? 'day-locked' : ''}`}
                          key={day}
                          onClick={() => onLessonClick(day)}
                          aria-label={`Lesson ${lessonNumber}: ${title}${isComplete ? ', completed' : isUnlocked ? ', ready to start' : ', locked'}`}
                        >
                          <span className="day-marker">
                            {isComplete ? <Check size={15} /> : isUnlocked ? <Play size={13} fill="currentColor" /> : <LockKeyhole size={14} />}
                          </span>
                          <span className="day-info">
                            <span className="day-number">LESSON {lessonNumber}</span>
                            <span className="day-title">{title}</span>
                          </span>
                          <span className={`day-status ${isComplete ? 'status-done' : isCurrent ? 'status-current' : ''}`}>
                            {isComplete ? 'Completed' : isCurrent ? 'Start here' : isUnlocked ? 'Ready' : lockHint}
                          </span>
                          <ChevronRight className="day-arrow" size={17} />
                        </button>
                      )
                    })}
                  </div>
                )}
              </article>
            )
          })}
        </div>
      )}
      <div className="path-footnote"><CircleHelp size={16} /><span>Pass each unit exam to unlock the next chapter. No deadlines, no pressure.</span></div>
    </section>
  )
}
