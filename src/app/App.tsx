import { useEffect, useState, type FormEvent } from 'react'
import { Sparkles, X } from 'lucide-react'
import { LeaderboardDialog } from '../components/account/LeaderboardDialog'
import { ProfileDialog } from '../components/account/ProfileDialog'
import { HeroSection } from '../components/landing/HeroSection'
import { ProgressOverview } from '../components/landing/ProgressOverview'
import { TodayBanner } from '../components/landing/TodayBanner'
import { LessonDialog } from '../components/learning/LessonDialog'
import { LearningPath } from '../components/learning/LearningPath'
import { UnitExamDialog } from '../components/learning/UnitExamDialog'
import { SiteFooter } from '../components/layout/SiteFooter'
import { SiteHeader } from '../components/layout/SiteHeader'
import { lessons, totalDays, units } from '../features/learning/data/curriculum'
import { videosByDay } from '../features/learning/data/videos'
import { useLearningStore } from '../features/learning/state/useLearningStore'
import { getLessonNumber } from '../features/learning/utils/lesson-number'

type Dialog = 'lesson' | 'unit-exam' | 'signup' | 'login' | 'leaderboard' | null

function App() {
  const {
    completedDays,
    watchedVideos,
    passedUnits,
    profile,
    completeDay,
    markVideoWatched,
    passUnit,
    saveProfile,
  } = useLearningStore()
  const [dialog, setDialog] = useState<Dialog>(null)
  const [activeDay, setActiveDay] = useState(1)
  const [activeUnitExam, setActiveUnitExam] = useState<number | null>(null)
  const [examAnswers, setExamAnswers] = useState<Record<number, string>>({})
  const [examScore, setExamScore] = useState<number | null>(null)
  const [selectedVideoIndex, setSelectedVideoIndex] = useState(0)
  const [isPlayingVideo, setIsPlayingVideo] = useState(false)
  const [notice, setNotice] = useState('')
  const [selectedAnswer, setSelectedAnswer] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const nextDay = Array.from({ length: totalDays }, (_, index) => index + 1).find(
    (day) => !completedDays.includes(day),
  ) ?? totalDays
  const lessonsCompleted = completedDays.length
  const activeLesson = lessons[activeDay]
  const activeUnit = units.find((unit) => unit.days.includes(activeDay))
  const activeVideos = videosByDay[activeDay] ?? []
  const activeVideo = activeVideos[selectedVideoIndex] ?? activeVideos[0]
  const videosWatched = activeVideos.filter((video) => watchedVideos.includes(video.id)).length
  const allVideosWatched = activeVideos.length > 0 && videosWatched === activeVideos.length
  const activeDayCompleted = completedDays.includes(activeDay)
  const isUnitEnd = activeUnit?.days[activeUnit.days.length - 1] === activeDay
  const canTakeUnitExam = Boolean(activeUnit && isUnitEnd && activeDayCompleted && !passedUnits.includes(activeUnit.id))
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
    openLesson(nextDay)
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
    if (selectedAnswer === activeLesson.answer) completeDay(activeDay)
  }

  const handleUnitExamSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!activeExamUnit || examQuestions.length !== 5) return
    const score = examQuestions.filter((question, index) => examAnswers[index] === question.answer).length
    setExamScore(score)
    if (score >= 4) passUnit(activeExamUnit.id)
  }

  const openProfile = (kind: 'signup' | 'login') => setDialog(kind)
  const closeDialog = () => setDialog(null)
  const goToNextLesson = () => document.getElementById('today')?.scrollIntoView({ behavior: 'smooth' })
  const showNotice = (message: string) => setNotice(message)

  const heroActionLabel = pendingExamUnit
    ? `Take Unit ${pendingExamUnit.id} exam`
    : lessonsCompleted === 0
      ? `Start Lesson ${getLessonNumber(1)}`
      : lessonsCompleted === totalDays
        ? `Review Lesson ${getLessonNumber(totalDays)}`
        : `Continue Lesson ${getLessonNumber(nextDay)}`

  return (
    <div className="app-shell min-h-screen bg-[#fff7fb] text-slate-900">
      <SiteHeader
        profile={profile}
        pendingExamUnitId={pendingExamUnit?.id ?? null}
        nextLessonNumber={getLessonNumber(nextDay)}
        onOpenProfile={openProfile}
        onOpenLeaderboard={() => setDialog('leaderboard')}
        onGoToNext={goToNextLesson}
      />
      <main id="top">
        <HeroSection actionLabel={heroActionLabel} onStart={startNextLesson} />
        <ProgressOverview completedLessons={lessonsCompleted} totalLessons={totalDays} />
        <TodayBanner
          pendingExamUnitId={pendingExamUnit?.id ?? null}
          completedLessons={lessonsCompleted}
          totalLessons={totalDays}
          nextLessonNumber={getLessonNumber(nextDay)}
          onStart={startNextLesson}
        />
        <LearningPath
          completedDays={completedDays}
          passedUnits={passedUnits}
          nextDay={nextDay}
          pendingExamUnitId={pendingExamUnit?.id ?? null}
          onLessonClick={handleDayClick}
        />
        <SiteFooter onOpenLeaderboard={() => setDialog('leaderboard')} />
      </main>

      {notice && (
        <div className="toast-message" role="status">
          <Sparkles size={16} />
          {notice}
          <button aria-label="Dismiss notification" onClick={() => setNotice('')}><X size={15} /></button>
        </div>
      )}

      {dialog === 'lesson' && activeLesson && (
        <LessonDialog
          day={activeDay}
          lessonNumber={getLessonNumber(activeDay)}
          nextLessonNumber={activeDay < totalDays ? getLessonNumber(activeDay + 1) : ''}
          totalLessons={totalDays}
          lesson={activeLesson}
          unitId={activeUnit?.id}
          videos={activeVideos}
          activeVideo={activeVideo}
          selectedVideoIndex={selectedVideoIndex}
          isPlayingVideo={isPlayingVideo}
          watchedVideos={watchedVideos}
          videosWatched={videosWatched}
          allVideosWatched={allVideosWatched}
          isCompleted={activeDayCompleted}
          canTakeUnitExam={canTakeUnitExam}
          selectedAnswer={selectedAnswer}
          submitted={submitted}
          onClose={closeDialog}
          onPlayVideo={() => setIsPlayingVideo(true)}
          onMarkVideoWatched={() => { if (activeVideo) markVideoWatched(activeVideo.id) }}
          onSelectVideo={(index) => { setSelectedVideoIndex(index); setIsPlayingVideo(false) }}
          onNextVideo={() => { setSelectedVideoIndex((index) => index + 1); setIsPlayingVideo(false) }}
          onSelectAnswer={(answer) => { setSelectedAnswer(answer); setSubmitted(false) }}
          onQuizSubmit={handleQuizSubmit}
          onStartUnitExam={openUnitExam}
          onContinue={() => openLesson(activeDay + 1)}
          onDone={() => { closeDialog(); showNotice('Nice work — your progress is saved on this device.') }}
        />
      )}

      {dialog === 'unit-exam' && activeExamUnit && (
        <UnitExamDialog
          unit={activeExamUnit}
          questions={examQuestions}
          nextLessonNumber={activeExamUnit.id < units.length ? getLessonNumber(activeExamUnit.days[activeExamUnit.days.length - 1] + 1) : ''}
          answers={examAnswers}
          score={examScore}
          onClose={closeDialog}
          onAnswer={(questionIndex, answer) => setExamAnswers((answers) => ({ ...answers, [questionIndex]: answer }))}
          onSubmit={handleUnitExamSubmit}
          onRetry={() => { setExamAnswers({}); setExamScore(null) }}
          onContinue={closeDialog}
          isLastUnit={activeExamUnit.id === units.length}
        />
      )}

      {(dialog === 'signup' || dialog === 'login') && (
        <ProfileDialog
          key={dialog}
          kind={dialog}
          profile={profile}
          onClose={closeDialog}
          onSwitch={setDialog}
          onSave={saveProfile}
          onNotice={showNotice}
        />
      )}

      {dialog === 'leaderboard' && (
        <LeaderboardDialog profile={profile} lessonsCompleted={lessonsCompleted} onClose={closeDialog} />
      )}
    </div>
  )
}

export default App
