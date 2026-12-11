import { useState } from 'react'
import { ChevronDown, Lock, Play } from 'lucide-react'

export default function ProgrammeCours({ modules, complet }) {
  const [moduleOuvert, setModuleOuvert] = useState(0)
  const [leconOuverte, setLeconOuverte] = useState(null)

  function basculerModule(index) {
    if (moduleOuvert === index) {
      setModuleOuvert(null)
    } else {
      setModuleOuvert(index)
    }
  }

  function basculerLecon(unModule, lecon) {
    if (unModule.locked) return

    if (leconOuverte === lecon.id) {
      setLeconOuverte(null)
    } else {
      setLeconOuverte(lecon.id)
    }
  }

  if (modules.length === 0) {
    return <p>Ce cours n’a pas encore de contenu.</p>
  }

  return (
    <div className="accordion-list">
      {modules.map((unModule, index) => (
        <div
          key={unModule.id}
          className={moduleOuvert === index ? 'accordion-item open' : 'accordion-item'}
        >
          <button type="button" className="accordion-trigger" onClick={() => basculerModule(index)}>
            <div className="acc-title-wrap">
              <span className="module-index">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <strong>{unModule.title}</strong>
                <span className="acc-sub">{unModule.lessons.length} leçon(s)</span>
              </div>
            </div>
            {unModule.locked && <Lock size={16} />}
            <ChevronDown className="acc-chevron" size={18} />
          </button>

          <div className="accordion-panel">
            <div className="accordion-inner">
              {unModule.lessons.map((lecon) => (
                <div key={lecon.id}>
                  <div
                    className={unModule.locked ? 'lesson-row lesson-locked' : 'lesson-row lesson-ouverte'}
                    onClick={() => basculerLecon(unModule, lecon)}
                  >
                    <span className="lesson-icon">
                      {unModule.locked ? <Lock size={14} /> : <Play size={14} />}
                    </span>
                    <span className="lesson-name">{lecon.title}</span>
                    {!complet && unModule.is_preview && <span className="pill-ice">Aperçu</span>}
                  </div>

                  {!unModule.locked && leconOuverte === lecon.id && (
                    <p className="lesson-content">{lecon.content}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}