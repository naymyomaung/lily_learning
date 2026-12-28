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
import { englishGrammarPlaylist, lessons, totalDays, units, useLearningStore } from './store'

type Dialog = 'lesson' | 'signup' | 'login' | 'leaderboard' | null

function App() {
  const { completedDays, watchedClasses, profile, completeDay, markClassWatched, saveProfile } = useLearningStore()
  const [dialog, setDialog] = useState<Dialog>(null)
  const [activeDay, setActiveDay] = useState(1)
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
  const activeDayCompleted = completedDays.includes(activeDay)
  const joinedName = profile?.name.trim().split(/\s+/)[0] || 'there'
  const classWatched = watchedClasses.includes(englishGrammarPlaylist.id)

  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(''), 3200)
    return () => window.clearTimeout(timer)
  }, [notice])

  useEffect(() => {
    setSelectedAnswer('')
    setSubmitted(false)
    setIsPlayingVideo(false)
  }, [activeDay, dialog])

  const openLesson = (day: number) => {
    setActiveDay(day)
    setSelectedAnswer('')
    setSubmitted(false)
    setIsPlayingVideo(false)
    setDialog('lesson')
  }

  const startNextLesson = () => {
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
    if (day > 1 && !completedDays.includes(day - 1)) {
      setNotice(`Finish Day ${day - 1} to unlock this lesson.`)
      return
    }
    openLesson(day)
  }

  const handleQuizSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!activeLesson || !selectedAnswer) return
    setSubmitted(true)
    if (selectedAnswer === activeLesson.answer) {
      completeDay(activeDay)
    }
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
          <button className="top-nav-link" onClick={() => { document.getElementById('today')?.scrollIntoView({ behavior: 'smooth' }); setMobileMenuOpen(false) }}>Day {nextDay}</button>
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
                {completedDays.length === 0 ? 'Start Day 1' : completedDays.includes(totalDays) ? `Review Day ${totalDays}` : `Continue Day ${nextDay}`}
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
            <div className="progress-copy"><strong>{lessonsCompleted}<span> / {totalDays} days</span></strong><span>{Math.round(progress)}% complete</span></div>
            <div className="progress-track" role="progressbar" aria-label="Course completion" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}>
              <span style={{ width: `${progress}%` }} />
            </div>
            <span className="progress-footnote">{lessonsCompleted === 0 ? 'Every expert starts somewhere.' : `${totalDays - lessonsCompleted} little steps left. You’ve got this.`}</span>
          </div>
          <div className="overview-card stat-card">
            <div className="overview-icon yellow-icon"><Zap size={18} fill="currentColor" /></div>
            <div className="stat-content"><span className="overview-label">TOTAL XP</span><strong>{lessonsCompleted * 100}<small> XP</small></strong><span className="stat-hint">Earn 100 XP for every day you complete</span></div>
          </div>
          <div className="overview-card stat-card streak-card">
            <div className="overview-icon peach-icon"><CalendarDays size={18} /></div>
            <div className="stat-content"><span className="overview-label">LESSONS COMPLETED</span><strong>{lessonsCompleted}<small> {lessonsCompleted === 1 ? 'day' : 'days'}</small></strong><span className="stat-hint">{lessonsCompleted ? 'Lovely work. Keep going at your pace!' : 'A little practice goes a long way'}</span></div>
          </div>
        </section>

        <section className="today-banner content-width" id="today">
          <div className="banner-icon"><Languages size={23} /></div>
          <div className="banner-copy"><span>YOUR NEXT CHAPTER</span><strong>{completedDays.length === 0 ? 'Start with the eight parts of speech' : completedDays.includes(totalDays) ? 'Revisit a lesson and keep your skills fresh' : `Pick up where you left off: Day ${nextDay}`}</strong><small><CalendarDays size={14} /> A welcoming, hands-on lesson is waiting for you</small></div>
          <button className="banner-button" onClick={startNextLesson}>{completedDays.length === 0 ? 'Start learning' : 'Continue learning'} <ArrowRight size={17} /></button>
        </section>

        <section className="path-section content-width" id="path">
          <div className="section-heading">
            <div>
              <div className="eyebrow section-eyebrow"><span className="eyebrow-dash" /> YOUR ROADMAP</div>
              <h2>Thirty-five days. <span>One new skill.</span></h2>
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
              <div className="map-roadmap" role="group" aria-label="35-day English learning road map">
                <div className="road-start"><span><Flag size={15} /> START HERE</span></div>
                {units.map((unit, unitIndex) => {
                  const unitCompleted = unit.days.filter((day) => completedDays.includes(day)).length
                  const unitAvailable = unit.days.some((day) => day === 1 || completedDays.includes(day - 1))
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
                    <section className={`map-chapter ${unitAvailable ? 'chapter-available' : ''} ${unitCompleted === unit.days.length ? 'chapter-complete' : ''}`} key={unit.id}>
                      <div className="chapter-ribbon">
                        <span className="chapter-ribbon-icon">{unitCompleted === unit.days.length ? <Check size={18} /> : <Languages size={18} />}</span>
                        <span className="chapter-ribbon-copy">
                          <span>UNIT {unitIndex + 1} <i /> DAYS {String(unit.days[0]).padStart(2, '0')}–{String(unit.days[unit.days.length - 1]).padStart(2, '0')}</span>
                          <strong>{unit.title}</strong>
                          <small>{unit.description}</small>
                        </span>
                        <span className="chapter-progress">{unitCompleted} / {unit.days.length}</span>
                      </div>
                      <div className="chapter-days">
                        <svg className="chapter-trail" viewBox={`0 0 100 ${unit.days.length * 96}`} preserveAspectRatio="none" aria-hidden="true">
                          <path className="trail-halo" d={chapterRoute} vectorEffect="non-scaling-stroke" />
                          <path className="trail-line" d={chapterRoute} vectorEffect="non-scaling-stroke" />
                        </svg>
                        {unit.days.map((day, dayIndex) => {
                          const isComplete = completedDays.includes(day)
                          const isUnlocked = day === 1 || completedDays.includes(day - 1)
                          const isCurrent = day === nextDay && !isComplete
                          const state = isComplete ? 'complete' : isCurrent ? 'current' : isUnlocked ? 'ready' : 'locked'
                          const side = day % 2 === 0 ? 'left' : 'right'
                          const title = lessons[day].title
                          return (
                            <button
                              className={`route-day route-${side} route-${state}`}
                              key={day}
                              onClick={() => handleDayClick(day)}
                              aria-label={`Day ${day}: ${title}, ${isComplete ? 'completed' : isUnlocked ? 'ready to start' : 'locked'}`}
                            >
                              <span className="route-day-card">
                                <span className="route-day-meta"><span>DAY {String(day).padStart(2, '0')}</span><span>{isComplete ? 'DONE' : isCurrent ? 'YOUR NEXT STEP' : isUnlocked ? 'READY' : 'LOCKED'}</span></span>
                                <strong>{title}</strong>
                                <small>{isComplete ? 'A new skill in your toolkit' : isCurrent ? 'Tap to start this lesson' : isUnlocked ? 'Your next stop on the trail' : `Complete Day ${day - 1} to continue`}</small>
                              </span>
                              <span className="route-stop" style={{ left: dayIndex % 2 === 0 ? '53%' : '47%' }}>{isComplete ? <Check size={16} /> : isUnlocked ? <Play size={14} fill="currentColor" /> : <span>{String(day).padStart(2, '0')}</span>}</span>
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
                const unitAvailable = unit.days.some((day) => day === 1 || completedDays.includes(day - 1))
                return (
                  <article className={`unit-card ${isExpanded ? 'unit-expanded' : ''}`} key={unit.id}>
                    <button className="unit-heading" onClick={() => toggleUnit(unit.id)} aria-expanded={isExpanded}>
                      <span className={`unit-number ${unitComplete === unit.days.length ? 'unit-number-done' : ''}`}>
                        {unitComplete === unit.days.length ? <Check size={17} /> : <span>{String(unitIndex + 1).padStart(2, '0')}</span>}
                      </span>
                      <span className="unit-heading-copy">
                        <span className="unit-kicker">DAYS {String(unit.days[0]).padStart(2, '0')}–{String(unit.days[unit.days.length - 1]).padStart(2, '0')} <i /> UNIT {unitIndex + 1}</span>
                        <strong>{unit.title}</strong>
                        <span className="unit-description">{unit.description}</span>
                      </span>
                      <span className="unit-progress">{unitComplete > 0 ? `${unitComplete}/${unit.days.length} complete` : unitAvailable ? 'Ready when you are' : 'Coming up'}</span>
                      <ChevronDown className={`unit-chevron ${isExpanded ? 'chevron-open' : ''}`} size={19} />
                    </button>
                    {isExpanded && (
                      <div className="day-list day-list-compact">
                        {unit.days.map((day) => {
                          const isComplete = completedDays.includes(day)
                          const isUnlocked = day === 1 || completedDays.includes(day - 1)
                          const isCurrent = day === nextDay && !isComplete
                          const title = lessons[day].title
                          return (
                            <button
                              className={`day-row ${isComplete ? 'day-complete' : ''} ${isCurrent ? 'day-current' : ''} ${!isUnlocked ? 'day-locked' : ''}`}
                              key={day}
                              onClick={() => handleDayClick(day)}
                              aria-label={`Day ${day}: ${title}${isComplete ? ', completed' : isUnlocked ? ', ready to start' : ', locked'}`}
                            >
                              <span className="day-marker">
                                {isComplete ? <Check size={15} /> : isUnlocked ? <Play size={13} fill="currentColor" /> : <LockKeyhole size={14} />}
                              </span>
                              <span className="day-info">
                                <span className="day-number">DAY {String(day).padStart(2, '0')}</span>
                                <span className="day-title">{title}</span>
                              </span>
                              <span className={`day-status ${isComplete ? 'status-done' : isCurrent ? 'status-current' : ''}`}>
                                {isComplete ? 'Completed' : isCurrent ? 'Start here' : isUnlocked ? 'Ready' : `Finish Day ${day - 1} to unlock`}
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
          <div className="path-footnote"><CircleHelp size={16} /><span>New lessons unlock as you go. No deadlines, no pressure — just steady progress.</span></div>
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
          <section className={`dialog-card ${dialog === 'lesson' ? 'lesson-dialog' : ''} ${dialog === 'lesson' && activeDay === 1 ? 'classroom-dialog' : ''}`} role="dialog" aria-modal="true" aria-labelledby="dialog-title" onClick={(event) => event.stopPropagation()}>
            <button className="dialog-close" aria-label="Close dialog" onClick={() => setDialog(null)}><X size={19} /></button>
            {dialog === 'lesson' && activeLesson && (
              <>
                <div className="lesson-topline"><span className="lesson-day-tag"><BookOpen size={14} /> DAY {String(activeDay).padStart(2, '0')}</span><span className="lesson-duration"><Clock3 size={14} /> {activeDay === 1 ? '8-part video playlist' : 'Quick lesson'}</span></div>
                <h2 id="dialog-title">{activeLesson.title}</h2>
                <p className="lesson-intro">{activeLesson.focus}</p>
                {activeDay === 1 && (
                  <div className="classroom-layout">
                    <div className="classroom-main">
                      <div className="class-video-frame">
                        {isPlayingVideo ? (
                          <iframe
                            key={englishGrammarPlaylist.id}
                            src={`https://www.youtube-nocookie.com/embed/videoseries?list=${englishGrammarPlaylist.id}&index=0&rel=0&playsinline=1&autoplay=1`}
                            title={englishGrammarPlaylist.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                          />
                        ) : (
                          <button className="video-poster" onClick={() => setIsPlayingVideo(true)} aria-label={`Play ${englishGrammarPlaylist.title}`}>
                            <img src={`https://img.youtube.com/vi/${englishGrammarPlaylist.thumbnailId}/hqdefault.jpg`} alt="" onError={(event) => { event.currentTarget.style.display = 'none' }} />
                            <span className="video-poster-play"><Play size={22} fill="currentColor" /></span>
                            <span className="video-poster-caption"><b>PLAY THE PLAYLIST</b><small>{englishGrammarPlaylist.title}</small></span>
                            <span className="video-provider">YOUTUBE PLAYLIST</span>
                          </button>
                        )}
                      </div>
                      <div className="class-clip-info">
                        <div><span>ENGLISH GRAMMAR SERIES</span><strong>{englishGrammarPlaylist.title}</strong><small>Watch the complete playlist in order</small></div>
                        <a href={`https://www.youtube.com/playlist?list=${englishGrammarPlaylist.id}`} target="_blank" rel="noreferrer">Open playlist <ArrowRight size={13} /></a>
                      </div>
                      <div className="class-video-actions">
                        <button className="mark-watched-button" onClick={() => markClassWatched(englishGrammarPlaylist.id)} disabled={classWatched}>
                          {classWatched ? <><Check size={15} /> Playlist watched</> : <>Mark playlist watched <Check size={15} /></>}
                        </button>
                      </div>
                    </div>
                    <aside className="class-playlist" aria-label="Day 1 video playlist">
                      <div className="playlist-heading"><span><Play size={14} fill="currentColor" /> CLASS PLAYLIST</span><small>{classWatched ? 'Watched' : 'Ready to play'}</small></div>
                      <div className="playlist-clips">
                        {[englishGrammarPlaylist].map((playlist) => (
                          <button
                            className={`playlist-clip playlist-clip-active ${classWatched ? 'playlist-clip-watched' : ''}`}
                            key={playlist.id}
                            onClick={() => setIsPlayingVideo(true)}
                            aria-current="true"
                          >
                            <span className="playlist-clip-number">{classWatched ? <Check size={13} /> : '01'}</span>
                            <span className="playlist-clip-copy"><strong>{playlist.title}</strong><small>8 parts of speech</small></span>
                            <Play className="playlist-playing" size={13} fill="currentColor" />
                          </button>
                        ))}
                      </div>
                      <div className="playlist-outline">
                        <span>THE EIGHT PARTS</span>
                        <p>Nouns · Pronouns · Verbs · Adjectives · Adverbs · Prepositions · Conjunctions · Interjections</p>
                      </div>
                    </aside>
                  </div>
                )}
                <div className="lesson-example">
                  <span>ENGLISH IN CONTEXT</span>
                  <p>{activeLesson.example}</p>
                  <small>Read it aloud, then try the quick check below.</small>
                </div>
                <form className="quiz-form" onSubmit={handleQuizSubmit}>
                  <fieldset>
                    <legend><span>QUICK CHECK</span>{activeLesson.question}</legend>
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
                  {submitted && selectedAnswer === activeLesson.answer && <p className="quiz-feedback correct-feedback"><CheckCircle2 size={17} /> That’s right! Day {activeDay} is in the books. <span>+100 XP</span></p>}
                  <div className="lesson-actions">
                    {submitted && selectedAnswer === activeLesson.answer && activeDay < totalDays ? (
                      <button className="primary-button" type="button" onClick={() => openLesson(activeDay + 1)}>Continue to Day {activeDay + 1} <ArrowRight size={16} /></button>
                    ) : activeDayCompleted ? (
                      <button className="primary-button" type="button" onClick={() => { setDialog(null); setNotice('Nice work — your progress is saved on this device.') }}>Done for now <Check size={16} /></button>
                    ) : (
                      <button className="primary-button" type="submit" disabled={!selectedAnswer}>Check my answer <ArrowRight size={16} /></button>
                    )}
                    <span><Zap size={14} /> {activeDayCompleted ? '100 XP earned' : 'Earn 100 XP when you get it right'}</span>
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
                <div className="learner-score"><span className="score-avatar">{profile?.name ? profile.name[0].toUpperCase() : <GraduationCap size={18} />}</span><span><b>{profile?.name || 'Your learning space'}</b><small>{lessonsCompleted} {lessonsCompleted === 1 ? 'day' : 'days'} completed</small></span><strong>{lessonsCompleted * 100} XP</strong></div>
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
