import { ArrowRight, GraduationCap, Sparkles, Trophy } from 'lucide-react'
import type { Profile } from '../../features/learning/data/curriculum'
import { DialogShell } from '../dialogs/DialogShell'

type LeaderboardDialogProps = {
  profile: Profile | null
  lessonsCompleted: number
  onClose: () => void
}

export function LeaderboardDialog({ profile, lessonsCompleted, onClose }: LeaderboardDialogProps) {
  return (
    <DialogShell onClose={onClose}>
      <div className="leaderboard-dialog">
        <div className="leaderboard-icon"><Trophy size={22} /></div>
        <div className="dialog-kicker"><Sparkles size={14} /> A LITTLE FRIENDLY MOTIVATION</div>
        <h2 id="dialog-title">Your progress,<br /><em>your way.</em></h2>
        <p>We’re getting the community leaderboard ready. For now, you’ve earned <strong>{lessonsCompleted * 100} XP</strong> on your English journey — and that counts.</p>
        <div className="learner-score">
          <span className="score-avatar">{profile?.name ? profile.name[0].toUpperCase() : <GraduationCap size={18} />}</span>
          <span><b>{profile?.name || 'Your learning space'}</b><small>{lessonsCompleted} {lessonsCompleted === 1 ? 'lesson' : 'lessons'} completed</small></span>
          <strong>{lessonsCompleted * 100} XP</strong>
        </div>
        <button className="primary-button" onClick={onClose}>Back to my path <ArrowRight size={16} /></button>
      </div>
    </DialogShell>
  )
}
