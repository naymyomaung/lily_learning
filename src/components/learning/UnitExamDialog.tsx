import type { FormEvent } from 'react'
import { ArrowRight, BookOpen, Check, CheckCircle2, CircleHelp } from 'lucide-react'
import type { Lesson, Unit } from '../../features/learning/data/curriculum'
import { DialogShell } from '../dialogs/DialogShell'

type UnitExamDialogProps = {
  unit: Unit
  questions: Lesson[]
  nextLessonNumber: string
  answers: Record<number, string>
  score: number | null
  onClose: () => void
  onAnswer: (questionIndex: number, answer: string) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  onRetry: () => void
  onContinue: () => void
  isLastUnit: boolean
}

export function UnitExamDialog({
  unit,
  questions,
  nextLessonNumber,
  answers,
  score,
  onClose,
  onAnswer,
  onSubmit,
  onRetry,
  onContinue,
  isLastUnit,
}: UnitExamDialogProps) {
  return (
    <DialogShell className="lesson-dialog unit-exam-dialog" onClose={onClose}>
      <div className="lesson-topline">
        <span className="lesson-day-tag"><BookOpen size={14} /> UNIT {String(unit.id).padStart(2, '0')} EXAM</span>
        <span className="lesson-duration"><CheckCircle2 size={14} /> 5 questions · pass 4</span>
      </div>
      <h2 id="dialog-title">{unit.title}</h2>
      <p className="lesson-intro">Review the five lessons in this chapter. Get at least four answers right to unlock the next unit.</p>
      {score !== null && (
        <p className={`quiz-feedback ${score >= 4 ? 'correct-feedback' : 'incorrect-feedback'}`}>
          {score >= 4 ? <CheckCircle2 size={17} /> : <CircleHelp size={17} />}
          {score >= 4 ? `Lovely work! You passed with ${score} out of 5.` : `You got ${score} out of 5. Try the unit exam again.`}
        </p>
      )}
      <form className="quiz-form unit-exam-form" onSubmit={onSubmit}>
        {questions.map((question, questionIndex) => (
          <fieldset key={`${unit.id}-${questionIndex}`}>
            <legend><span>QUESTION {questionIndex + 1} OF 5</span>{question.question}</legend>
            <div className="quiz-options">
              {question.options.map((option) => (
                <label className={`quiz-option ${answers[questionIndex] === option ? 'option-selected' : ''} ${score !== null && option === question.answer ? 'option-correct' : ''} ${score !== null && answers[questionIndex] === option && option !== question.answer ? 'option-incorrect' : ''}`} key={option}>
                  <input
                    type="radio"
                    name={`unit-${unit.id}-question-${questionIndex}`}
                    value={option}
                    checked={answers[questionIndex] === option}
                    disabled={score !== null}
                    required
                    onChange={() => onAnswer(questionIndex, option)}
                  />
                  <span className="radio-mark">{score !== null && option === question.answer ? <Check size={14} /> : null}</span>
                  <span>{option}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
        <div className="lesson-actions">
          {score === null ? (
            <button className="primary-button" type="submit" disabled={Object.keys(answers).length !== questions.length}>Submit unit exam <ArrowRight size={16} /></button>
          ) : score >= 4 ? (
            <button className="primary-button" type="button" onClick={onContinue}>
              {isLastUnit ? 'Finish course' : `Continue to Lesson ${nextLessonNumber}`}
              <ArrowRight size={16} />
            </button>
          ) : (
            <button className="primary-button" type="button" onClick={onRetry}>Try the exam again <ArrowRight size={16} /></button>
          )}
          <span><CheckCircle2 size={14} /> Your result is saved on this device</span>
        </div>
      </form>
    </DialogShell>
  )
}
