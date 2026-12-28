import { useState } from 'react'
import { ArrowRight, ChevronDown, Flower2, Menu, X } from 'lucide-react'
import type { Profile } from '../../features/learning/data/curriculum'

type SiteHeaderProps = {
  profile: Profile | null
  pendingExamUnitId: number | null
  nextLessonNumber: string
  onOpenProfile: (kind: 'signup' | 'login') => void
  onOpenLeaderboard: () => void
  onGoToNext: () => void
}

export function SiteHeader({
  profile,
  pendingExamUnitId,
  nextLessonNumber,
  onOpenProfile,
  onOpenLeaderboard,
  onGoToNext,
}: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const openProfile = (kind: 'signup' | 'login') => {
    onOpenProfile(kind)
    setMobileMenuOpen(false)
  }

  return (
    <>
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
          <button className="top-nav-link" onClick={() => { onGoToNext(); setMobileMenuOpen(false) }}>
            {pendingExamUnitId ? `Unit ${pendingExamUnitId} exam` : `Lesson ${nextLessonNumber}`}
          </button>
          <button className="top-nav-link" onClick={() => { onOpenLeaderboard(); setMobileMenuOpen(false) }}>Leaderboard</button>
          <div className="mobile-account-actions">
            <button className="login-button" onClick={() => openProfile('login')}>Log in</button>
            <button className="signup-button" onClick={() => openProfile('signup')}>Sign up <ArrowRight size={15} /></button>
          </div>
        </nav>

        <div className="account-actions">
          {profile ? (
            <button className="profile-chip" onClick={() => openProfile('signup')} title="Update your learner profile">
              <span className="profile-avatar">{profile.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join('').toUpperCase()}</span>
              <span className="profile-name">{profile.name.split(/\s+/)[0]}</span>
              <ChevronDown size={15} />
            </button>
          ) : (
            <>
              <button className="login-button" onClick={() => openProfile('login')}>Log in</button>
              <button className="signup-button" onClick={() => openProfile('signup')}>Sign up <ArrowRight size={15} /></button>
            </>
          )}
        </div>
      </header>
      {mobileMenuOpen && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMobileMenuOpen(false)} />}
    </>
  )
}
