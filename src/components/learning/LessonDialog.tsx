import type { FormEvent } from 'react'
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Play,
  Zap,
} from 'lucide-react'
import type { Lesson } from '../../features/learning/data/curriculum'
import type { LessonVideo } from '../../features/learning/data/videos'
import { DialogShell } from '../dialogs/DialogShell'

type LessonDialogProps = {
  day: number
  lessonNumber: string
  nextLessonNumber: string
  totalLessons: number
  lesson: Lesson
  unitId?: number
  videos: LessonVideo[]
  activeVideo?: LessonVideo
  selectedVideoIndex: number
  isPlayingVideo: boolean
  watchedVideos: string[]
  videosWatched: number
  allVideosWatched: boolean
  isCompleted: boolean
  canTakeUnitExam: boolean
  selectedAnswer: string
  submitted: boolean
  onClose: () => void
  onPlayVideo: () => void
  onMarkVideoWatched: () => void
  onSelectVideo: (index: number) => void
  onNextVideo: () => void
  onSelectAnswer: (answer: string) => void
  onQuizSubmit: (event: FormEvent<HTMLFormElement>) => void
  onStartUnitExam: (unitId: number) => void
  onContinue: () => void
  onDone: () => void
}

export function LessonDialog({
  day,
  lessonNumber,
  nextLessonNumber,
  totalLessons,
  lesson,
  unitId,
  videos,
  activeVideo,
  selectedVideoIndex,
  isPlayingVideo,
  watchedVideos,
  videosWatched,
  allVideosWatched,
  isCompleted,
  canTakeUnitExam,
  selectedAnswer,
  submitted,
  onClose,
  onPlayVideo,
  onMarkVideoWatched,
  onSelectVideo,
  onNextVideo,
  onSelectAnswer,
  onQuizSubmit,
  onStartUnitExam,
  onContinue,
  onDone,
}: LessonDialogProps) {
  return (
    <DialogShell className="lesson-dialog classroom-dialog" onClose={onClose}>
      <div className="lesson-topline">
        <span className="lesson-day-tag"><BookOpen size={14} /> LESSON {lessonNumber}</span>
        <span className="lesson-duration"><Play size={13} /> {videos.length} {videos.length === 1 ? 'lesson video' : 'lesson videos'}</span>
      </div>
      <h2 id="dialog-title">{lesson.title}</h2>
      <p className="lesson-intro">{lesson.focus}</p>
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
              <button className="video-poster" onClick={onPlayVideo} aria-label={`Play ${activeVideo.title}`}>
                <img src={`https://img.youtube.com/vi/${activeVideo.id}/hqdefault.jpg`} alt="" onError={(event) => { event.currentTarget.style.display = 'none' }} />
                <span className="video-poster-play"><Play size={22} fill="currentColor" /></span>
                <span className="video-poster-caption"><b>LESSON {lessonNumber} · VIDEO {selectedVideoIndex + 1}</b><small>{activeVideo.title}</small></span>
                <span className="video-provider">LESSON VIDEO</span>
              </button>
            ) : null}
          </div>
          {activeVideo && (
            <>
              <div className="class-clip-info">
                <div>
                  <span>LESSON {lessonNumber} · VIDEO {selectedVideoIndex + 1} OF {videos.length}</span>
                  <strong>{activeVideo.title}</strong>
                  <small>From your English grammar course</small>
                </div>
                <a href={`https://www.youtube.com/watch?v=${activeVideo.id}`} target="_blank" rel="noreferrer">Open video <ArrowRight size={13} /></a>
              </div>
              <div className="class-video-actions">
                <button className="mark-watched-button" onClick={onMarkVideoWatched} disabled={watchedVideos.includes(activeVideo.id)}>
                  {watchedVideos.includes(activeVideo.id) ? <><Check size={15} /> Video watched</> : <>Mark video watched <Check size={15} /></>}
                </button>
                {selectedVideoIndex < videos.length - 1 && (
                  <button className="next-clip-button" onClick={onNextVideo}>
                    Next video <ArrowRight size={14} />
                  </button>
                )}
              </div>
            </>
          )}
        </div>
        <aside className="class-playlist" aria-label={`Lesson ${lessonNumber} videos`}>
          <div className="playlist-heading">
            <span><Play size={14} fill="currentColor" /> LESSON VIDEOS</span>
            <small>{videosWatched}/{videos.length} watched</small>
          </div>
          <div className="playlist-clips">
            {videos.map((video, index) => {
              const videoWatched = watchedVideos.includes(video.id)
              return (
                <button
                  className={`playlist-clip ${selectedVideoIndex === index ? 'playlist-clip-active' : ''} ${videoWatched ? 'playlist-clip-watched' : ''}`}
                  key={video.id}
                  onClick={() => onSelectVideo(index)}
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
        <p>{lesson.example}</p>
        <small>Read it aloud, then try the quick check below.</small>
      </div>
      {!allVideosWatched && <p className="video-watch-hint">Watch and mark every video above to unlock today’s quick check.</p>}
      <form className="quiz-form" onSubmit={onQuizSubmit}>
        <fieldset>
          <legend><span>LESSON {lessonNumber} QUICK CHECK</span>{lesson.question}</legend>
          <div className="quiz-options">
            {lesson.options.map((option) => (
              <label className={`quiz-option ${selectedAnswer === option ? 'option-selected' : ''} ${submitted && option === lesson.answer ? 'option-correct' : ''} ${submitted && selectedAnswer === option && option !== lesson.answer ? 'option-incorrect' : ''}`} key={option}>
                <input type="radio" name="answer" value={option} checked={selectedAnswer === option} onChange={() => onSelectAnswer(option)} />
                <span className="radio-mark">{submitted && option === lesson.answer ? <Check size={14} /> : null}</span>
                <span>{option}</span>
              </label>
            ))}
          </div>
        </fieldset>
        {submitted && selectedAnswer !== lesson.answer && <p className="quiz-feedback incorrect-feedback">Not quite — have another look at the example and try again.</p>}
        {submitted && selectedAnswer === lesson.answer && <p className="quiz-feedback correct-feedback"><CheckCircle2 size={17} /> That’s right! Lesson {lessonNumber} is in the books. <span>+100 XP</span></p>}
        <div className="lesson-actions">
          {canTakeUnitExam && unitId ? (
            <button className="primary-button" type="button" onClick={() => onStartUnitExam(unitId)}>Take Unit {unitId} exam <ArrowRight size={16} /></button>
          ) : submitted && selectedAnswer === lesson.answer && day < totalLessons ? (
            <button className="primary-button" type="button" onClick={onContinue}>Continue to Lesson {nextLessonNumber} <ArrowRight size={16} /></button>
          ) : isCompleted ? (
            <button className="primary-button" type="button" onClick={onDone}>Done for now <Check size={16} /></button>
          ) : (
            <button className="primary-button" type="submit" disabled={!selectedAnswer || !allVideosWatched}>Check my answer <ArrowRight size={16} /></button>
          )}
          <span><Zap size={14} /> {canTakeUnitExam ? 'Pass the exam to unlock the next chapter' : isCompleted ? '100 XP earned' : 'Earn 100 XP when you get it right'}</span>
        </div>
      </form>
    </DialogShell>
  )
}
