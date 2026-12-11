import { useState } from 'react'
import { Plus, X } from 'lucide-react'

export default function PanneauQuiz({ quiz, surLancer, surClore, surNouveauQuiz }) {
  const [question, setQuestion] = useState('')
  const [options, setOptions] = useState(['', ''])
  const [bonneReponse, setBonneReponse] = useState(0)
  const [envoi, setEnvoi] = useState(false)

  const reponses = Object.values(quiz?.reponses || {})
  const nombreBonnesReponses = reponses.filter((reponse) => reponse === quiz?.bonneReponse).length

  async function lancer(evenement) {
    evenement.preventDefault()
    setEnvoi(true)
    try {
      await surLancer({
        question: question.trim(),
        options: options.map((option) => option.trim()),
        bonneReponse,
      })
    } finally {
      setEnvoi(false)
    }
  }

  function modifierOption(index, valeur) {
    setOptions((actuelles) => actuelles.map((option, position) => (position === index ? valeur : option)))
  }

  function supprimerOption(index) {
    setOptions((actuelles) => actuelles.filter((_, position) => position !== index))
    setBonneReponse((actuelle) => (actuelle === index ? 0 : actuelle > index ? actuelle - 1 : actuelle))
  }

  if (quiz) {
    return (
      <div className="quiz-prof chat-liste">
        <h3>{quiz.actif ? 'Quiz en cours' : 'Résultats du quiz'}</h3>
        <p className="quiz-question">{quiz.question}</p>
        <p className="quiz-resume">
          {reponses.length} réponse(s) · {nombreBonnesReponses} bonne(s)
        </p>
        {quiz.options.map((option, index) => {
          const nombre = reponses.filter((reponse) => reponse === index).length
          const pourcentage = reponses.length ? Math.round((nombre / reponses.length) * 100) : 0
          return (
            <div key={index} className={index === quiz.bonneReponse ? 'quiz-resultat correct' : 'quiz-resultat'}>
              <div>
                <span>{option}</span>
                <strong>{nombre} ({pourcentage}%)</strong>
              </div>
              <div className="quiz-barre">
                <span style={{ width: pourcentage + '%' }} />
              </div>
            </div>
          )
        })}
        {quiz.actif ? (
          <button type="button" className="btn-royal" onClick={surClore}>
            Clôturer le quiz
          </button>
        ) : (
          <button type="button" className="btn-outline" onClick={surNouveauQuiz}>
            Nouveau quiz
          </button>
        )}
      </div>
    )
  }

  return (
    <form className="quiz-prof chat-liste" onSubmit={lancer}>
      <h3>Créer un quiz</h3>
      <label className="quiz-libelle" htmlFor="quiz-question">
        Question
      </label>
      <textarea
        id="quiz-question"
        value={question}
        onChange={(evenement) => setQuestion(evenement.target.value)}
        maxLength={240}
        required
      />
      <fieldset className="quiz-options">
        <legend>Choix de réponses (cochez la bonne réponse)</legend>
        {options.map((option, index) => (
          <div className="quiz-option-edition" key={index}>
            <input
              type="radio"
              name="quiz-bonne-reponse"
              checked={bonneReponse === index}
              onChange={() => setBonneReponse(index)}
              aria-label={'Définir le choix ' + (index + 1) + ' comme bonne réponse'}
            />
            <input
              type="text"
              value={option}
              onChange={(evenement) => modifierOption(index, evenement.target.value)}
              placeholder={'Choix ' + (index + 1)}
              maxLength={120}
              required
              aria-label={'Choix de réponse ' + (index + 1)}
            />
            {options.length > 2 && (
              <button
                type="button"
                className="recherche-effacer"
                onClick={() => supprimerOption(index)}
                aria-label={'Supprimer le choix ' + (index + 1)}
              >
                <X size={16} />
              </button>
            )}
          </div>
        ))}
        {options.length < 4 && (
          <button type="button" className="btn-outline btn-sm" onClick={() => setOptions((actuelles) => [...actuelles, ''])}>
            <Plus size={15} />
            Ajouter un choix
          </button>
        )}
      </fieldset>
      <button type="submit" className="btn-royal" disabled={envoi || !question.trim() || options.some((option) => !option.trim())}>
        Lancer le quiz
      </button>
    </form>
  )
}
