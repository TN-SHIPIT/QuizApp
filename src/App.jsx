import { useState ,useRef} from 'react'
import './App.css'
import { fetchAPI } from './HttpClient'
import { decodeHtmlEntities, displayAnswerFormat } from './randomAnswersFormat'
let pointer=0
function App() {
  const [difficulty, setDifficulty] = useState('easy')
  const questionCount=useRef(null)
  const introPage=useRef(null) 
  const questionPage=useRef(null)
  let questionRef=useRef(null)
  let option1=useRef(null)
  let option2=useRef(null)
  let option3=useRef(null)
  let option4=useRef(null)
  let jsonResponse=useRef(null) 
   
  return (
    <>
      <main
        ref={questionPage}
        className='hidden min-h-screen items-center justify-center bg-gradient-to-br from-indigo-950 via-indigo-900 to-blue-950 px-4 py-10 text-slate-100'
      >
        <section className='w-full max-w-3xl rounded-3xl border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-md sm:p-10'>
          <p className='mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300'>
            Computing Quiz
          </p>
          <h2
            ref={questionRef}
            className='mb-8 text-2xl font-bold leading-snug text-white sm:text-3xl'
          ></h2>

          <div className='grid gap-4 sm:grid-cols-2'>
            <label className='flex cursor-pointer items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 text-lg text-white shadow-lg transition hover:border-cyan-300 hover:bg-white/15'>
              <input
                type='radio'
                name='answerOptions'
                value='option1'
                className='h-5 w-5 accent-cyan-300'
              />
              <span ref={option1}></span>
            </label>
            <label className='flex cursor-pointer items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 text-lg text-white shadow-lg transition hover:border-cyan-300 hover:bg-white/15'>
              <input
                type='radio'
                name='answerOptions'
                value='option2'
                className='h-5 w-5 accent-cyan-300'
              />
              <span ref={option2}></span>
            </label>
            <label className='flex cursor-pointer items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 text-lg text-white shadow-lg transition hover:border-cyan-300 hover:bg-white/15'>
              <input
                type='radio'
                name='answerOptions'
                value='option3'
                className='h-5 w-5 accent-cyan-300'
              />
              <span ref={option3}></span>
            </label>
            <label className='flex cursor-pointer items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 text-lg text-white shadow-lg transition hover:border-cyan-300 hover:bg-white/15'>
              <input
                type='radio'
                name='answerOptions'
                value='option4'
                className='h-5 w-5 accent-cyan-300'
              />
              <span ref={option4}></span>
            </label>
          </div>

          <button
            type='button'
            className='mt-8 w-full rounded-2xl bg-cyan-400 px-6 py-3 text-lg font-bold text-indigo-950 shadow-lg transition hover:bg-cyan-300 sm:w-auto'
            onClick={async()=>{
              pointer+=1
              const length=jsonResponse.results.length
              if(pointer<length)
              {
                let questionString=jsonResponse.results[pointer].question
                 questionRef.current.textContent=decodeHtmlEntities(questionString)
                  let correctanswer=jsonResponse.results[pointer].correct_answer
                 let incorrectAnswer1=jsonResponse.results[pointer].incorrect_answers[0]
                 let incorrectAnswer2=jsonResponse.results[pointer].incorrect_answers[1]
                 let incorrectAnswer3=jsonResponse.results[pointer].incorrect_answers[2]

                 let result=displayAnswerFormat(correctanswer,incorrectAnswer1,incorrectAnswer2,incorrectAnswer3)
                 option1.current.textContent=result[0]
                 option2.current.textContent=result[1]
                 option3.current.textContent=result[2]
                 option4.current.textContent=result[3]

              }
              else{
              console.log("FINISHED!")
              pointer=0
              }
              
            }

            }
          >
            Next
          </button>
        </section>
      </main>
      <main
        ref={introPage}
        className='flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-950 via-indigo-900 to-blue-950 px-4 py-10 text-slate-100'
      >
        <section className='w-full max-w-md rounded-3xl border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-md sm:p-10'>
          <h1 className='mb-8 text-center text-5xl font-bold leading-tight text-white sm:text-6xl'>
            Computing
            <br />
            Quiz
          </h1>

          <div className='flex flex-col gap-6'>
            <div className='flex flex-col gap-2'>
              <label
                htmlFor='question-count'
                className='text-sm font-semibold text-slate-200'
              >
                No of Questions
              </label>
              <input
                id='question-count'
                ref={questionCount}
                type='number'
                min={1}
                max={50}
                className='w-full rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-base text-white outline-none transition placeholder:text-slate-400 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/30'
              />
            </div>

            <div className='flex flex-col gap-2'>
              <label
                htmlFor='difficulty'
                className='text-sm font-semibold text-slate-200'
              >
                Select Difficulty Level
              </label>
              <select
                id='difficulty'
                value={difficulty}
                onChange={(event) => setDifficulty(event.target.value)}
                className='w-full rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-base text-white outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/30'
              >
                <option value='easy' className='text-slate-900'>
                  Easy
                </option>
                <option value='medium' className='text-slate-900'>
                  Medium
                </option>
                <option value='hard' className='text-slate-900'>
                  Hard
                </option>
              </select>
            </div>

            <button
              type='button'
              className='mt-2 w-full rounded-2xl bg-cyan-400 px-6 py-3 text-lg font-bold text-indigo-950 shadow-lg transition hover:bg-cyan-300'
              onClick={ async ()=> {
                jsonResponse=await fetchAPI(questionCount.current.value, difficulty)
                 introPage.current.style.display="none"
                 console.log(jsonResponse)
                 questionPage.current.style.display="flex"
                 let questionString=jsonResponse.results[pointer].question
                 questionRef.current.textContent=decodeHtmlEntities(questionString)
                 let correctanswer=jsonResponse.results[pointer].correct_answer
                 let incorrectAnswer1=jsonResponse.results[pointer].incorrect_answers[0]
                 let incorrectAnswer2=jsonResponse.results[pointer].incorrect_answers[1]
                 let incorrectAnswer3=jsonResponse.results[pointer].incorrect_answers[2]

                 let result=displayAnswerFormat(correctanswer,incorrectAnswer1,incorrectAnswer2,incorrectAnswer3)
                 option1.current.textContent=result[0]
                 option2.current.textContent=result[1]
                 option3.current.textContent=result[2]
                 option4.current.textContent=result[3]
              }}
            >
              Press Play
            </button>
          </div>
        </section>
      </main>
    </>
  )
}

export default App
