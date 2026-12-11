import { CalendarDays, Radio, Users } from 'lucide-react'

export default function ResumeLives({ lives }) {
  const nombreProgrammes = lives.filter((live) => live.status === 'scheduled').length
  const nombreEnCours = lives.filter((live) => live.status === 'live').length
  const nombreTermines = lives.filter((live) => live.status === 'ended').length

  return (
    <section className="live-resume" aria-label="Résumé des séances">
      <article className="live-resume-carte">
        <CalendarDays size={20} />
        <div>
          <strong>{nombreProgrammes}</strong>
          <span>programmés</span>
        </div>
      </article>
      <article className="live-resume-carte live">
        <Radio size={20} />
        <div>
          <strong>{nombreEnCours}</strong>
          <span>en cours</span>
        </div>
      </article>
      <article className="live-resume-carte">
        <Users size={20} />
        <div>
          <strong>30</strong>
          <span>places maximum</span>
        </div>
      </article>
      {nombreTermines > 0 && (
        <article className="live-resume-carte">
          <div>
            <strong>{nombreTermines}</strong>
            <span>terminés</span>
          </div>
        </article>
      )}
    </section>
  )
}
