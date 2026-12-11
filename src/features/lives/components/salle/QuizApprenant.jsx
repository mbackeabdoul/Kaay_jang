export default function QuizApprenant({ quiz, envoiEnCours, surReponse, surFermer }) {
  return (
    <section className="quiz-live" aria-live="polite">
      {quiz.actif ? (
        <>
          <span className="quiz-etiquette">Quiz en direct</span>
          {quiz.reponse === null ? (
            <>
              <h3>{quiz.question}</h3>
              <div className="quiz-choix-apprenant">
                {quiz.options.map((option, index) => (
                  <button
                    key={index}
                    type="button"
                    className="btn-outline"
                    onClick={() => surReponse(index)}
                    disabled={envoiEnCours}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="quiz-reponse-envoyee" role="status">
              <p>Réponse envoyée. Le professeur affichera les résultats après le quiz.</p>
              <button type="button" className="btn-outline btn-sm" onClick={surFermer}>
                Fermer
              </button>
            </div>
          )}
        </>
      ) : (
        <>
          <h3>Quiz clôturé</h3>
          <p>Les résultats sont réservés au professeur.</p>
          <button type="button" className="btn-outline btn-sm" onClick={surFermer}>
            Fermer
          </button>
        </>
      )}
    </section>
  )
}
