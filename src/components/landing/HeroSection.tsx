import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock3,
  Flower2,
} from 'lucide-react'

type HeroSectionProps = {
  actionLabel: string
  onStart: () => void
}

export function HeroSection({ actionLabel, onStart }: HeroSectionProps) {
  return (
    <section className="hero content-width">
      <div className="hero-copy">
        <div className="eyebrow"><Flower2 size={15} /> LEARN A LITTLE, BLOOM A LOT</div>
        <h1>Grow your English,<br /><span>one lovely lesson at a time.</span></h1>
        <p className="hero-description">
          Build grammar, vocabulary, and speaking confidence in 35 friendly lessons.
          No rush, just a clear next step.
        </p>
        <div className="hero-actions">
          <button className="primary-button" onClick={onStart}>
            {actionLabel}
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
          <div className="window-bar"><span /><span /><span /><small>today&apos;s phrase</small></div>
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
  )
}
