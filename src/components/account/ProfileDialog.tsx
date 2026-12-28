import { useState, type FormEvent } from 'react'
import { ArrowRight, Sparkles } from 'lucide-react'
import type { Profile } from '../../features/learning/data/curriculum'
import { DialogShell } from '../dialogs/DialogShell'

type ProfileDialogProps = {
  kind: 'signup' | 'login'
  profile: Profile | null
  onClose: () => void
  onSwitch: (kind: 'signup' | 'login') => void
  onSave: (profile: Profile) => void
  onNotice: (message: string) => void
}

export function ProfileDialog({ kind, profile, onClose, onSwitch, onSave, onNotice }: ProfileDialogProps) {
  const [name, setName] = useState(profile?.name ?? '')
  const [email, setEmail] = useState(profile?.email ?? '')
  const [goal, setGoal] = useState(profile?.goal ?? '')
  const joinedName = profile?.name.trim().split(/\s+/)[0] || 'there'

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const learnerName = name.trim() || profile?.name || email.split('@')[0]
    onSave({ name: learnerName, email: email.trim(), goal })
    onClose()
    onNotice(kind === 'login' ? `Welcome back, ${learnerName.split(' ')[0]}!` : 'Your learning space is ready. Let’s get started!')
  }

  return (
    <DialogShell onClose={onClose}>
      <div className="dialog-kicker"><Sparkles size={14} /> YOUR NEXT CHAPTER STARTS HERE</div>
      <h2 id="dialog-title">{kind === 'login' ? <>Welcome back,<br /><em>{joinedName}.</em></> : <>A little space<br />to <em>grow.</em></>}</h2>
      <p className="profile-dialog-copy">{kind === 'login' ? 'Your learning progress is saved on this device. Add your email to jump back in.' : 'Save your progress and make this learning path your own.'}</p>
      <form className="profile-form" onSubmit={handleSubmit}>
        {kind === 'signup' && <label>Your name<input autoComplete="name" name="name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Jamie Morgan" required /></label>}
        <label>Email address<input autoComplete="email" name="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" required /></label>
        {kind === 'signup' && (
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
        <button className="primary-button form-submit" type="submit">{kind === 'login' ? 'Continue learning' : 'Create my learning space'} <ArrowRight size={16} /></button>
      </form>
      <p className="form-disclaimer">A friendly demo account, saved right here in your browser.</p>
      <button className="form-switch" onClick={() => onSwitch(kind === 'login' ? 'signup' : 'login')}>
        {kind === 'login' ? 'New around here? Sign up' : 'Already have a profile? Log in'}
      </button>
    </DialogShell>
  )
}
