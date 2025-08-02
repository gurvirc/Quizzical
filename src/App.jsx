import React from "react"
import { decode } from 'html-entities'
export default function App(){
  const [displayInitial, setDisplayInitial]=React.useState(false)
  const [questions, setQuestion]=React.useState([])

  const displayQuiz= questions.map((q, index)=>(
    <div key={index} className="questions-answers" >
      <h3 className="quiz-question">{decode(q.question)}</h3>

      <div className="answers">
        <button >{decode(q.correct_answer)}</button>
        {q.incorrect_answers.map((element, index)=>(
        <button>{element}</button>
        ))}
      </div>
      <hr></hr>
      
    </div>
  ))

  function startQuiz(){
    setDisplayInitial(true)
    fetch("https://opentdb.com/api.php?amount=5")
    .then(res=> res.json())
    .then(data => {
      console.log("API response:", data) // check the entire returned object
      console.log("Questions:", data.results) // check just the results array
      setQuestion(data.results)
    })

    .catch(err => console.error("API fetch error:", err))
  }
  

  return(
    <>
    {!displayInitial? (<main className="start-page">
       <img src="/src/img/blob 5.svg" alt="Decorative blob" className="blob-yellow" />
      <img src="/src/img/blueBlob.svg" className="blob-blue"/>
      <h1>Quizzical</h1>
      <p>Some description if needed</p>
      <button onClick={startQuiz}>Start quiz</button>
    </main>):(


      <section>
        <img src="/src/img/blob 5.svg" alt="Decorative blob" className="blob-yellow" />
      <img src="/src/img/blueBlob.svg" className="blob-blue"/>
        {displayQuiz}
      </section>
    )}

    </>
    
  )
}
