import { useEffect, useState, type FormEvent } from 'react'
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Clock3,
  Compass,
  Flower2,
  Flag,
  GraduationCap,
  List,
  LockKeyhole,
  Languages,
  Map,
  Menu,
  Play,
  Sparkles,
  TreePine,
  Trophy,
  X,
  Zap,
} from 'lucide-react'
import { lessons, totalDays, units, useLearningStore } from './store'
import { videosByDay } from './videos'

type Dialog = 'lesson' | 'unit-exam' | 'signup' | 'login' | 'leaderboard' | null

const getLessonNumber = (day: number) => {
  const unit = units.find((candidate) => candidate.days.includes(day))
  if (!unit) throw new Error(`Lesson ${day} is not assigned to a unit`)
  return `${unit.id}.${unit.days.indexOf(day) + 1}`
}

function App() {
  const { completedDays, watchedVideos, passedUnits, profile, completeDay, markVideoWatched, passUnit, saveProfile } = useLearningStore()
  const [dialog, setDialog] = useState<Dialog>(null)
  const [activeDay, setActiveDay] = useState(1)
  const [activeUnitExam, setActiveUnitExam] = useState<number | null>(null)
  const [examAnswers, setExamAnswers] = useState<Record<number, string>>({})
  const [examScore, setExamScore] = useState<number | null>(null)
  const [selectedVideoIndex, setSelectedVideoIndex] = useState(0)
  const [isPlayingVideo, setIsPlayingVideo] = useState(false)
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map')
  const [expandedUnits, setExpandedUnits] = useState<number[]>([1, 2])
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [notice, setNotice] = useState('')
  const [selectedAnswer, setSelectedAnswer] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [goal, setGoal] = useState('')

  const nextDay = Array.from({ length: totalDays }, (_, index) => index + 1).find(
    (day) => !completedDays.includes(day),
  ) ?? totalDays
  const lessonsCompleted = completedDays.length
  const progress = Math.min((lessonsCompleted / totalDays) * 100, 100)
  const activeLesson = lessons[activeDay]
  const activeUnit = units.find((unit) => unit.days.includes(activeDay))
  const activeVideos = videosByDay[activeDay] ?? []
  const activeVideo = activeVideos[selectedVideoIndex] ?? activeVideos[0]
  const videosWatched = activeVideos.filter((video) => watchedVideos.includes(video.id)).length
  const allVideosWatched = activeVideos.length > 0 && videosWatched === activeVideos.length
  const activeDayCompleted = completedDays.includes(activeDay)
  const isUnitEnd = activeUnit?.days[activeUnit.days.length - 1] === activeDay
  const canTakeUnitExam = Boolean(activeUnit && isUnitEnd && activeDayCompleted && !passedUnits.includes(activeUnit.id))
  const joinedName = profile?.name.trim().split(/\s+/)[0] || 'there'
  const pendingExamUnit = units.find(
    (unit) => unit.days.every((day) => completedDays.includes(day)) && !passedUnits.includes(unit.id),
  )
  const activeExamUnit = units.find((unit) => unit.id === activeUnitExam)
  const examQuestions = activeExamUnit?.days.map((day) => lessons[day]) ?? []

  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(''), 3200)
    return () => window.clearTimeout(timer)
  }, [notice])

  useEffect(() => {
    setSelectedAnswer('')
    setSubmitted(false)
    setSelectedVideoIndex(0)
    setIsPlayingVideo(false)
  }, [activeDay, dialog])

  const openLesson = (day: number) => {
    setActiveDay(day)
    setSelectedAnswer('')
    setSubmitted(false)
    setSelectedVideoIndex(0)
    setIsPlayingVideo(false)
    setDialog('lesson')
  }

  const openUnitExam = (unitId: number) => {
    setActiveUnitExam(unitId)
    setExamAnswers({})
    setExamScore(null)
    setDialog('unit-exam')
  }

  const startNextLesson = () => {
    if (pendingExamUnit) {
      openUnitExam(pendingExamUnit.id)
      return
    }
    if (completedDays.includes(totalDays)) {
      openLesson(totalDays)
      return
    }
    openLesson(nextDay)
  }

  const toggleUnit = (unitId: number) => {
    setExpandedUnits((current) =>
      current.includes(unitId)
        ? current.filter((id) => id !== unitId)
        : [...current, unitId],
    )
  }

  const handleDayClick = (day: number) => {
    const startsUnit = day > 1 && (day - 1) % 5 === 0
    const previousUnitId = (day - 1) / 5
    if (startsUnit && !passedUnits.includes(previousUnitId)) {
      setNotice(`Pass the Unit ${previousUnitId} exam to unlock this chapter.`)
      return
    }
    if (day > 1 && !completedDays.includes(day - 1)) {
      setNotice(`Finish Lesson ${getLessonNumber(day - 1)} to unlock this lesson.`)
      return
    }
    openLesson(day)
  }

  const handleQuizSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!activeLesson || !selectedAnswer || !allVideosWatched) return
    setSubmitted(true)
    if (selectedAnswer === activeLesson.answer) {
      completeDay(activeDay)
    }
  }

  const handleUnitExamSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!activeExamUnit || examQuestions.length !== 5) return
    const score = examQuestions.filter((question, index) => examAnswers[index] === question.answer).length
    setExamScore(score)
    if (score >= 4) {
      passUnit(activeExamUnit.id)
    }
  }

  const markActiveVideoWatched = () => {
    if (activeVideo) markVideoWatched(activeVideo.id)
  }

  const handleProfileSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const learnerName = name.trim() || profile?.name || email.split('@')[0]
    saveProfile({ name: learnerName, email: email.trim(), goal })
    setDialog(null)
    setNotice(dialog === 'login' ? `Welcome back, ${learnerName.split(' ')[0]}!` : 'Your learning space is ready. Let’s get started!')
  }

  const openProfileForm = (kind: 'signup' | 'login') => {
    setName(profile?.name ?? '')
    setEmail(profile?.email ?? '')
    setGoal(profile?.goal ?? '')
    setDialog(kind)
    setMobileMenuOpen(false)
  }

  return (
    <div className="app-shell min-h-screen bg-[#fff7fb] text-slate-900">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Lily Learning home">
          <span className="brand-mark"><Flower2 size={19} strokeWidth={2.2} /></span>
          <span className="brand-name">Lily Learning</span>
          <span className="brand-tag">ENGLISH</span>
        </a>

        <button
          className="mobile-menu-button"
          aria-label={mobileMenuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((open) => !open)}
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav className={`top-nav ${mobileMenuOpen ? 'top-nav-open' : ''}`} aria-label="Primary">
          <a className="top-nav-link active" href="#path" onClick={() => setMobileMenuOpen(false)}>Learning path</a>
          <button className="top-nav-link" onClick={() => { document.getElementById('today')?.scrollIntoView({ behavior: 'smooth' }); setMobileMenuOpen(false) }}>{pendingExamUnit ? `Unit ${pendingExamUnit.id} exam` : `Lesson ${getLessonNumber(nextDay)}`}</button>
          <button className="top-nav-link" onClick={() => { setDialog('leaderboard'); setMobileMenuOpen(false) }}>Leaderboard</button>
          <div className="mobile-account-actions">
            <button className="login-button" onClick={() => openProfileForm('login')}>Log in</button>
            <button className="signup-button" onClick={() => openProfileForm('signup')}>Sign up <ArrowRight size={15} /></button>
          </div>
        </nav>

        <div className="account-actions">
          {profile ? (
            <button className="profile-chip" onClick={() => openProfileForm('signup')} title="Update your learner profile">
              <span className="profile-avatar">{profile.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join('').toUpperCase()}</span>
              <span className="profile-name">{profile.name.split(/\s+/)[0]}</span>
              <ChevronDown size={15} />
            </button>
          ) : (
            <>
              <button className="login-button" onClick={() => openProfileForm('login')}>Log in</button>
              <button className="signup-button" onClick={() => openProfileForm('signup')}>Sign up <ArrowRight size={15} /></button>
            </>
          )}
        </div>
      </header>

      <main id="top">
        <section className="hero content-width">
          <div className="hero-copy">
            <div className="eyebrow"><Flower2 size={15} /> LEARN A LITTLE, BLOOM A LOT</div>
            <h1>Grow your English,<br /><span>one lovely lesson at a time.</span></h1>
            <p className="hero-description">
              Build grammar, vocabulary, and speaking confidence in 35 friendly lessons.
              No rush, just a clear next step.
            </p>
            <div className="hero-actions">
              <button className="primary-button" onClick={startNextLesson}>
                {pendingExamUnit ? `Take Unit ${pendingExamUnit.id} exam` : completedDays.length === 0 ? `Start Lesson ${getLessonNumber(1)}` : completedDays.includes(totalDays) ? `Review Lesson ${getLessonNumber(totalDays)}` : `Continue Lesson ${getLessonNumber(nextDay)}`}
                <ArrowRight size={17} />
              </button>
              <span className="hero-caption"><Clock3 size={15} /> Practice at your own pace</span>
            </div>
            <div className="hero-highlights">
              <span><CheckCircle2 size={16} /> Beginner friendly</span>
              <span><CheckCircle2 size={16} /> Learn by doing</span>
              <span><CheckCircle2 size={16} /> Your pace, your path</span>
            </div>
          </div>

          <div className="hero-art" aria-label="A preview of an English vocabulary lesson">
            <div className="art-glow" />
            <div className="code-window">
              <div className="window-bar"><span /><span /><span /><small>today's phrase</small></div>
              <div className="code-lines" aria-hidden="true">
                <div><i>01</i><span className="code-purple">WORD</span> <span className="code-blue">courage</span></div>
                <div><i>02</i><span className="code-purple">PHRASE</span> <span className="code-green">give it a try</span></div>
                <div><i>03</i><span className="code-purple">SAY IT</span> <span className="code-blue">/ɡɪv ɪt ə traɪ/</span></div>
                <div><i>04</i></div>
                <div><i>05</i><span className="code-green">I had the courage to speak.</span><span className="code-cursor" /></div>
              </div>
              <div className="code-result"><span className="result-prompt">›</span> A phrase for your next conversation <Check size={14} /></div>
            </div>
            <div className="art-note"><Flower2 className="note-spark" size={18} /><span>It starts with<br /><b>one small step.</b></span></div>
            <div className="floating-badge"><span><Flower2 size={16} /></span> Every little word helps you bloom.</div>
          </div>
        </section>

        <section className="overview content-width" aria-label="Your learning progress">
          <div className="overview-card progress-card">
            <div className="progress-topline">
              <div className="overview-icon purple-icon"><GraduationCap size={19} /></div>
              <span className="overview-label">YOUR LEARNING PATH</span>
              <span className="level-tag">{lessonsCompleted === 0 ? 'New learner' : 'On your way'}</span>
            </div>
            <div className="progress-copy"><strong>{lessonsCompleted}<span> / {totalDays} lessons</span></strong><span>{Math.round(progress)}% complete</span></div>
            <div className="progress-track" role="progressbar" aria-label="Course completion" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}>
              <span style={{ width: `${progress}%` }} />
            </div>
            <span className="progress-footnote">{lessonsCompleted === 0 ? 'Every expert starts somewhere.' : `${totalDays - lessonsCompleted} little steps left. You’ve got this.`}</span>
          </div>
          <div className="overview-card stat-card">
            <div className="overview-icon yellow-icon"><Zap size={18} fill="currentColor" /></div>
            <div className="stat-content"><span className="overview-label">TOTAL XP</span><strong>{lessonsCompleted * 100}<small> XP</small></strong><span className="stat-hint">Earn 100 XP for every lesson you complete</span></div>
          </div>
          <div className="overview-card stat-card streak-card">
            <div className="overview-icon peach-icon"><CalendarDays size={18} /></div>
            <div className="stat-content"><span className="overview-label">LESSONS COMPLETED</span><strong>{lessonsCompleted}<small> {lessonsCompleted === 1 ? 'lesson' : 'lessons'}</small></strong><span className="stat-hint">{lessonsCompleted ? 'Lovely work. Keep going at your pace!' : 'A little practice goes a long way'}</span></div>
          </div>
        </section>

        <section className="today-banner content-width" id="today">
          <div className="banner-icon"><Languages size={23} /></div>
          <div className="banner-copy"><span>YOUR NEXT CHAPTER</span><strong>{pendingExamUnit ? `Finish Unit ${pendingExamUnit.id} with its exam` : completedDays.length === 0 ? 'Start with the grammar series' : completedDays.includes(totalDays) ? 'Revisit a lesson and keep your skills fresh' : `Pick up where you left off: Lesson ${getLessonNumber(nextDay)}`}</strong><small><CalendarDays size={14} /> {pendingExamUnit ? 'Pass the exam to unlock your next chapter' : 'A welcoming, hands-on lesson is waiting for you'}</small></div>
          <button className="banner-button" onClick={startNextLesson}>{pendingExamUnit ? 'Take exam' : completedDays.length === 0 ? 'Start learning' : 'Continue learning'} <ArrowRight size={17} /></button>
        </section>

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
                          const isCurrent = day === nextDay && !isComplete && !pendingExamUnit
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
                              onClick={() => handleDayClick(day)}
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
                          const isCurrent = day === nextDay && !isComplete && !pendingExamUnit
                          const title = lessons[day].title
                          const lessonNumber = getLessonNumber(day)
                          const lockHint = startsUnit && completedDays.includes(day - 1)
                            ? `Pass Unit ${requiredUnitId} exam to unlock`
                            : day > 1 ? `Finish Lesson ${getLessonNumber(day - 1)} to unlock` : ''
                          return (
                            <button
                              className={`day-row ${isComplete ? 'day-complete' : ''} ${isCurrent ? 'day-current' : ''} ${!isUnlocked ? 'day-locked' : ''}`}
                              key={day}
                              onClick={() => handleDayClick(day)}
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

        <footer className="site-footer content-width">
          <a className="brand footer-brand" href="#top"><span className="brand-mark"><Flower2 size={16} /></span><span className="brand-name">Lily Learning</span></a>
          <span>A little progress, every day.</span>
          <button onClick={() => setDialog('leaderboard')}><Trophy size={15} /> Your learning, your pace</button>
        </footer>
      </main>

      {mobileMenuOpen && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMobileMenuOpen(false)} />}
      {notice && <div className="toast-message" role="status"><Sparkles size={16} />{notice}<button aria-label="Dismiss notification" onClick={() => setNotice('')}><X size={15} /></button></div>}

      {dialog && (
        <div className="dialog-backdrop" onClick={() => setDialog(null)}>
          <section className={`dialog-card ${dialog === 'lesson' ? 'lesson-dialog classroom-dialog' : ''} ${dialog === 'unit-exam' ? 'lesson-dialog unit-exam-dialog' : ''}`} role="dialog" aria-modal="true" aria-labelledby="dialog-title" onClick={(event) => event.stopPropagation()}>
            <button className="dialog-close" aria-label="Close dialog" onClick={() => setDialog(null)}><X size={19} /></button>
            {dialog === 'lesson' && activeLesson && (
              <>
                <div className="lesson-topline">
                  <span className="lesson-day-tag"><BookOpen size={14} /> LESSON {getLessonNumber(activeDay)}</span>
                  <span className="lesson-duration"><Play size={13} /> {activeVideos.length} {activeVideos.length === 1 ? 'lesson video' : 'lesson videos'}</span>
                </div>
                <h2 id="dialog-title">{activeLesson.title}</h2>
                <p className="lesson-intro">{activeLesson.focus}</p>
                <div className="classroom-layout">
                  <div className="classroom-main">
                    <div className="class-video-frame">
                      {isPlayingVideo && activeVideo ? (
                        <iframe
                          key={activeVideo.id}
                          src={`https://www.youtube-nocookie.com/embed/${activeVideo.id}?rel=0&playsinline=1&autoplay=1`}
                          title={activeVideo.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          referrerPolicy="strict-origin-when-cross-origin"
                          allowFullScreen
                        />
                      ) : activeVideo ? (
                        <button className="video-poster" onClick={() => setIsPlayingVideo(true)} aria-label={`Play ${activeVideo.title}`}>
                          <img src={`https://img.youtube.com/vi/${activeVideo.id}/hqdefault.jpg`} alt="" onError={(event) => { event.currentTarget.style.display = 'none' }} />
                          <span className="video-poster-play"><Play size={22} fill="currentColor" /></span>
                          <span className="video-poster-caption"><b>LESSON {getLessonNumber(activeDay)} · VIDEO {selectedVideoIndex + 1}</b><small>{activeVideo.title}</small></span>
                          <span className="video-provider">LESSON VIDEO</span>
                        </button>
                      ) : null}
                    </div>
                    {activeVideo && (
                      <>
                        <div className="class-clip-info">
                          <div>
                            <span>LESSON {getLessonNumber(activeDay)} · VIDEO {selectedVideoIndex + 1} OF {activeVideos.length}</span>
                            <strong>{activeVideo.title}</strong>
                            <small>From your English grammar course</small>
                          </div>
                          <a href={`https://www.youtube.com/watch?v=${activeVideo.id}`} target="_blank" rel="noreferrer">Open video <ArrowRight size={13} /></a>
                        </div>
                        <div className="class-video-actions">
                          <button className="mark-watched-button" onClick={markActiveVideoWatched} disabled={watchedVideos.includes(activeVideo.id)}>
                            {watchedVideos.includes(activeVideo.id) ? <><Check size={15} /> Video watched</> : <>Mark video watched <Check size={15} /></>}
                          </button>
                          {selectedVideoIndex < activeVideos.length - 1 && (
                            <button className="next-clip-button" onClick={() => { setSelectedVideoIndex((index) => index + 1); setIsPlayingVideo(false) }}>
                              Next video <ArrowRight size={14} />
                            </button>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                  <aside className="class-playlist" aria-label={`Lesson ${getLessonNumber(activeDay)} videos`}>
                    <div className="playlist-heading">
                      <span><Play size={14} fill="currentColor" /> LESSON VIDEOS</span>
                      <small>{videosWatched}/{activeVideos.length} watched</small>
                    </div>
                    <div className="playlist-clips">
                      {activeVideos.map((video, index) => {
                        const videoWatched = watchedVideos.includes(video.id)
                        return (
                          <button
                            className={`playlist-clip ${selectedVideoIndex === index ? 'playlist-clip-active' : ''} ${videoWatched ? 'playlist-clip-watched' : ''}`}
                            key={video.id}
                            onClick={() => { setSelectedVideoIndex(index); setIsPlayingVideo(false) }}
                            aria-current={selectedVideoIndex === index ? 'true' : undefined}
                          >
                            <span className="playlist-clip-number">{videoWatched ? <Check size={13} /> : String(index + 1).padStart(2, '0')}</span>
                            <span className="playlist-clip-copy"><strong>{video.title}</strong><small>{videoWatched ? 'Watched' : selectedVideoIndex === index ? 'Now playing' : 'Ready to watch'}</small></span>
                            {selectedVideoIndex === index && <Play className="playlist-playing" size={13} fill="currentColor" />}
                          </button>
                        )
                      })}
                    </div>
                    <div className="playlist-outline">
                      <span>YOUR DAILY CLASS</span>
                      <p>Watch each video, mark it watched, then try the quick check.</p>
                    </div>
                  </aside>
                </div>
                <div className="lesson-example">
                  <span>ENGLISH IN CONTEXT</span>
                  <p>{activeLesson.example}</p>
                  <small>Read it aloud, then try the quick check below.</small>
                </div>
                {!allVideosWatched && <p className="video-watch-hint">Watch and mark every video above to unlock today’s quick check.</p>}
                <form className="quiz-form" onSubmit={handleQuizSubmit}>
                  <fieldset>
                    <legend><span>LESSON {getLessonNumber(activeDay)} QUICK CHECK</span>{activeLesson.question}</legend>
                    <div className="quiz-options">
                      {activeLesson.options.map((option) => (
                        <label className={`quiz-option ${selectedAnswer === option ? 'option-selected' : ''} ${submitted && option === activeLesson.answer ? 'option-correct' : ''} ${submitted && selectedAnswer === option && option !== activeLesson.answer ? 'option-incorrect' : ''}`} key={option}>
                          <input type="radio" name="answer" value={option} checked={selectedAnswer === option} onChange={() => { setSelectedAnswer(option); setSubmitted(false) }} />
                          <span className="radio-mark">{submitted && option === activeLesson.answer ? <Check size={14} /> : null}</span>
                          <span>{option}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  {submitted && selectedAnswer !== activeLesson.answer && <p className="quiz-feedback incorrect-feedback">Not quite — have another look at the example and try again.</p>}
                  {submitted && selectedAnswer === activeLesson.answer && <p className="quiz-feedback correct-feedback"><CheckCircle2 size={17} /> That’s right! Lesson {getLessonNumber(activeDay)} is in the books. <span>+100 XP</span></p>}
                  <div className="lesson-actions">
                    {canTakeUnitExam ? (
                      <button className="primary-button" type="button" onClick={() => activeUnit && openUnitExam(activeUnit.id)}>Take Unit {activeUnit?.id} exam <ArrowRight size={16} /></button>
                    ) : submitted && selectedAnswer === activeLesson.answer && activeDay < totalDays ? (
                      <button className="primary-button" type="button" onClick={() => openLesson(activeDay + 1)}>Continue to Lesson {getLessonNumber(activeDay + 1)} <ArrowRight size={16} /></button>
                    ) : activeDayCompleted ? (
                      <button className="primary-button" type="button" onClick={() => { setDialog(null); setNotice('Nice work — your progress is saved on this device.') }}>Done for now <Check size={16} /></button>
                    ) : (
                      <button className="primary-button" type="submit" disabled={!selectedAnswer || !allVideosWatched}>Check my answer <ArrowRight size={16} /></button>
                    )}
                    <span><Zap size={14} /> {canTakeUnitExam ? 'Pass the exam to unlock the next chapter' : activeDayCompleted ? '100 XP earned' : 'Earn 100 XP when you get it right'}</span>
                  </div>
                </form>
              </>
            )}

            {dialog === 'unit-exam' && activeExamUnit && (
              <>
                <div className="lesson-topline">
                  <span className="lesson-day-tag"><BookOpen size={14} /> UNIT {String(activeExamUnit.id).padStart(2, '0')} EXAM</span>
                  <span className="lesson-duration"><CheckCircle2 size={14} /> 5 questions · pass 4</span>
                </div>
                <h2 id="dialog-title">{activeExamUnit.title}</h2>
                <p className="lesson-intro">Review the five lessons in this chapter. Get at least four answers right to unlock the next unit.</p>
                {examScore !== null && (
                  <p className={`quiz-feedback ${examScore >= 4 ? 'correct-feedback' : 'incorrect-feedback'}`}>
                    {examScore >= 4 ? <CheckCircle2 size={17} /> : <CircleHelp size={17} />}
                    {examScore >= 4 ? `Lovely work! You passed with ${examScore} out of 5.` : `You got ${examScore} out of 5. Try the unit exam again.`}
                  </p>
                )}
                <form className="quiz-form unit-exam-form" onSubmit={handleUnitExamSubmit}>
                  {examQuestions.map((question, questionIndex) => (
                    <fieldset key={`${activeExamUnit.id}-${questionIndex}`}>
                      <legend><span>QUESTION {questionIndex + 1} OF 5</span>{question.question}</legend>
                      <div className="quiz-options">
                        {question.options.map((option) => (
                          <label className={`quiz-option ${examAnswers[questionIndex] === option ? 'option-selected' : ''} ${examScore !== null && option === question.answer ? 'option-correct' : ''} ${examScore !== null && examAnswers[questionIndex] === option && option !== question.answer ? 'option-incorrect' : ''}`} key={option}>
                            <input
                              type="radio"
                              name={`unit-${activeExamUnit.id}-question-${questionIndex}`}
                              value={option}
                              checked={examAnswers[questionIndex] === option}
                              disabled={examScore !== null}
                              required
                              onChange={() => setExamAnswers((answers) => ({ ...answers, [questionIndex]: option }))}
                            />
                            <span className="radio-mark">{examScore !== null && option === question.answer ? <Check size={14} /> : null}</span>
                            <span>{option}</span>
                          </label>
                        ))}
                      </div>
                    </fieldset>
                  ))}
                  <div className="lesson-actions">
                    {examScore === null ? (
                      <button className="primary-button" type="submit" disabled={Object.keys(examAnswers).length !== examQuestions.length}>Submit unit exam <ArrowRight size={16} /></button>
                    ) : examScore >= 4 ? (
                      <button className="primary-button" type="button" onClick={() => setDialog(null)}>
                        {activeExamUnit.id === units.length ? 'Finish course' : `Continue to Lesson ${getLessonNumber(activeExamUnit.days[activeExamUnit.days.length - 1] + 1)}`}
                        <ArrowRight size={16} />
                      </button>
                    ) : (
                      <button className="primary-button" type="button" onClick={() => { setExamAnswers({}); setExamScore(null) }}>Try the exam again <ArrowRight size={16} /></button>
                    )}
                    <span><CheckCircle2 size={14} /> Your result is saved on this device</span>
                  </div>
                </form>
              </>
            )}

            {(dialog === 'signup' || dialog === 'login') && (
              <>
                <div className="dialog-kicker"><Sparkles size={14} /> YOUR NEXT CHAPTER STARTS HERE</div>
                <h2 id="dialog-title">{dialog === 'login' ? <>Welcome back,<br /><em>{joinedName}.</em></> : <>A little space<br />to <em>grow.</em></>}</h2>
                <p className="profile-dialog-copy">{dialog === 'login' ? 'Your learning progress is saved on this device. Add your email to jump back in.' : 'Save your progress and make this learning path your own.'}</p>
                <form className="profile-form" onSubmit={handleProfileSubmit}>
                  {dialog === 'signup' && <label>Your name<input autoComplete="name" name="name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Jamie Morgan" required /></label>}
                  <label>Email address<input autoComplete="email" name="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" required /></label>
                  {dialog === 'signup' && (
                    <label>What would you like to improve?
                      <select name="goal" value={goal} onChange={(event) => setGoal(event.target.value)} required>
                        <option value="" disabled>Choose your next goal</option>
                        <option value="speak-confidently">Speak English with confidence</option>
                        <option value="improve-grammar">Improve my grammar</option>
                        <option value="grow-vocabulary">Grow my vocabulary</option>
                        <option value="practice-conversation">Practice everyday conversation</option>
                        <option value="exploring">I’m still exploring</option>
                      </select>
                    </label>
                  )}
                  <button className="primary-button form-submit" type="submit">{dialog === 'login' ? 'Continue learning' : 'Create my learning space'} <ArrowRight size={16} /></button>
                </form>
                <p className="form-disclaimer">A friendly demo account, saved right here in your browser.</p>
                <button className="form-switch" onClick={() => openProfileForm(dialog === 'login' ? 'signup' : 'login')}>
                  {dialog === 'login' ? 'New around here? Sign up' : 'Already have a profile? Log in'}
                </button>
              </>
            )}

            {dialog === 'leaderboard' && (
              <div className="leaderboard-dialog">
                <div className="leaderboard-icon"><Trophy size={22} /></div>
                <div className="dialog-kicker"><Sparkles size={14} /> A LITTLE FRIENDLY MOTIVATION</div>
                <h2 id="dialog-title">Your progress,<br /><em>your way.</em></h2>
                <p>We’re getting the community leaderboard ready. For now, you’ve earned <strong>{lessonsCompleted * 100} XP</strong> on your English journey — and that counts.</p>
                <div className="learner-score"><span className="score-avatar">{profile?.name ? profile.name[0].toUpperCase() : <GraduationCap size={18} />}</span><span><b>{profile?.name || 'Your learning space'}</b><small>{lessonsCompleted} {lessonsCompleted === 1 ? 'lesson' : 'lessons'} completed</small></span><strong>{lessonsCompleted * 100} XP</strong></div>
                <button className="primary-button" onClick={() => setDialog(null)}>Back to my path <ArrowRight size={16} /></button>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  )
}

export default App
