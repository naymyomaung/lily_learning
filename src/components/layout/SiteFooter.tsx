import { Flower2, Trophy } from 'lucide-react'

type SiteFooterProps = {
  onOpenLeaderboard: () => void
}

export function SiteFooter({ onOpenLeaderboard }: SiteFooterProps) {
  return (
    <footer className="site-footer content-width">
      <a className="brand footer-brand" href="#top">
        <span className="brand-mark"><Flower2 size={16} /></span>
        <span className="brand-name">Lily Learning</span>
      </a>
      <span>A little progress, every day.</span>
      <button onClick={onOpenLeaderboard}><Trophy size={15} /> Your learning, your pace</button>
    </footer>
  )
}
