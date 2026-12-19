import { useEffect, useRef, useState } from 'react'
import './App.css'
import { fetchAPI, fetchQuestionCounts } from './HttpClient'
import { decodeHtmlEntities, displayAnswerFormat } from './randomAnswersFormat'
let pointer=0
function App() {
  const [difficulty, setDifficulty] = useState('easy')
  const [errorMessage, setErrorMessage] = useState('')
  const [quizNotice, setQuizNotice] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [questionCounts, setQuestionCounts] = useState(null)
  const [countError, setCountError] = useState('')
  const questionCount=useRef(null)
  const introPage=useRef(null) 
  const questionPage=useRef(null)
  const [shuffleList,updateShuffle]=useState([])
  const [answerselected,chooseOption]=useState(null)
  const [pointerToAnswer,answerRefUpdate]=useState(null)
  let questionRef=useRef(null)
  let option1=useRef(null)
  let option2=useRef(null)
  let option3=useRef(null)
  let option4=useRef(null)
  const jsonResponse=useRef(null) 
  const approximateMax = questionCounts
    ? Math.min(50, questionCounts[difficulty])
    : 50

  useEffect(() => {
    let isCurrent = true

    fetchQuestionCounts()
      .then((counts) => {
        if (isCurrent) {
          setQuestionCounts(counts)
        }
      })
      .catch((error) => {
        if (isCurrent) {
          setCountError(
            error instanceof Error ? error.message : 'Unable to load question availability',
          )
        }
      })

    return () => {
      isCurrent = false
    }
  }, [])
   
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
          {quizNotice && (
            <p className='mb-4 text-sm text-cyan-200'>
              {quizNotice}
            </p>
          )}
          <h2
            ref={questionRef}
            className='mb-8 text-2xl font-bold leading-snug text-white sm:text-3xl'
          ></h2>

          <div className='grid gap-4 sm:grid-cols-2'>
            <label className='flex cursor-pointer items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 text-lg text-white shadow-lg transition hover:border-cyan-300 hover:bg-white/15'>
              <input
                type='radio'
                name='answerOptions'
                value={shuffleList[0]}
                className='h-5 w-5 accent-cyan-300'
                onChange={(e)=> {
                let selectedValue=e.target.value
                chooseOption(selectedValue)
                 const  refPointer=option1
                answerRefUpdate(refPointer)
                }
                }
              />
              <span ref={option1}></span>
            </label>
            <label className='flex cursor-pointer items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 text-lg text-white shadow-lg transition hover:border-cyan-300 hover:bg-white/15'>
              <input
                type='radio'
                name='answerOptions'
                value={shuffleList[1]}
                className='h-5 w-5 accent-cyan-300'
                onChange={(e)=> {
                let selectedValue=e.target.value
                chooseOption(selectedValue)
                 const refPointer=option2
                answerRefUpdate(refPointer)
                }
                }

              />
              <span ref={option2}></span>
            </label>
            <label className='flex cursor-pointer items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 text-lg text-white shadow-lg transition hover:border-cyan-300 hover:bg-white/15'>
              <input
                type='radio'
                name='answerOptions'
                value={shuffleList[2]}
                className='h-5 w-5 accent-cyan-300'
                onChange={(e)=> {
                let selectedValue=e.target.value
                chooseOption(selectedValue)
                const refPointer=option3
                answerRefUpdate(refPointer)
                }
                }
              />
              <span ref={option3}></span>
            </label>
            <label className='flex cursor-pointer items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 text-lg text-white shadow-lg transition hover:border-cyan-300 hover:bg-white/15'>
              <input
                type='radio'
                name='answerOptions'
                value={shuffleList[3]}
                className='h-5 w-5 accent-cyan-300'
                onChange={(e)=> {
                let selectedValue=e.target.value
                chooseOption(selectedValue)
                const refPointer=option4
                answerRefUpdate(refPointer)
                }
                }
              />
              <span ref={option4}></span>
            </label>
          </div>

          <button
            type='button'
            className='mt-8 w-full rounded-2xl bg-cyan-400 px-6 py-3 text-lg font-bold text-indigo-950 shadow-lg transition hover:bg-cyan-300 sm:w-auto'
            onClick={async()=>{
              if(answerselected===null){
               setErrorMessage("Please select the option first!")
               return
              }

              const label=pointerToAnswer.current.closest('label')
              if(decodeHtmlEntities(jsonResponse.current.results[pointer].correct_answer)===answerselected){
                label.classList.remove('bg-white/10')
                label.classList.add('bg-green-400')

                setTimeout(()=>{
                  const card=questionPage.current.querySelector('section')
                  const exitAnimation=card.animate(
                    [
                      { transform:'translateX(0) scale(1)', opacity:1 },
                      { transform:'translateX(-70px) scale(.96)', opacity:0 },
                    ],
                    { duration:260, easing:'cubic-bezier(.4,0,.2,1)', fill:'forwards' },
                  )

                  setTimeout(()=>{
                    exitAnimation.cancel()
                    label.classList.remove('bg-green-400')
                    label.classList.add('bg-white/10')

                    pointer+=1
                    const length=jsonResponse.current.results.length
                    if(pointer<length)
                    {
                      let questionString=jsonResponse.current.results[pointer].question
                      questionRef.current.textContent=decodeHtmlEntities(questionString)

                      let correctanswer=jsonResponse.current.results[pointer].correct_answer
                      let incorrectAnswer1=jsonResponse.current.results[pointer].incorrect_answers[0]
                      let incorrectAnswer2=jsonResponse.current.results[pointer].incorrect_answers[1]
                      let incorrectAnswer3=jsonResponse.current.results[pointer].incorrect_answers[2]
                      let result=displayAnswerFormat(correctanswer,incorrectAnswer1,incorrectAnswer2,incorrectAnswer3)
                      updateShuffle(result)

                      option1.current.textContent=result[0]
                      option2.current.textContent=result[1]
                      option3.current.textContent=result[2]
                      option4.current.textContent=result[3]
                    }
                    else{
                      console.log("FINISHED!")
                      pointer=0
                    }

                    const setNull=null
                    answerRefUpdate(setNull)
                    chooseOption(setNull)

                    card.animate(
                      [
                        { transform:'translateX(70px) scale(.96)', opacity:0 },
                        { transform:'translateX(0) scale(1)', opacity:1 },
                      ],
                      { duration:380, easing:'cubic-bezier(.16,1,.3,1)' },
                    )
                  },260)
                },700)
              }
              else{
                label.classList.remove('bg-white/10')
                label.classList.add('bg-red-400')

                setTimeout(()=>{
                  const card=questionPage.current.querySelector('section')
                  const exitAnimation=card.animate(
                    [
                      { transform:'translateX(0) scale(1)', opacity:1 },
                      { transform:'translateX(-70px) scale(.96)', opacity:0 },
                    ],
                    { duration:260, easing:'cubic-bezier(.4,0,.2,1)', fill:'forwards' },
                  )

                  setTimeout(()=>{
                    exitAnimation.cancel()
                    label.classList.remove('bg-red-400')
                    label.classList.add('bg-white/10')

                    pointer+=1
                    const length=jsonResponse.current.results.length
                    if(pointer<length)
                    {
                      let questionString=jsonResponse.current.results[pointer].question
                      questionRef.current.textContent=decodeHtmlEntities(questionString)

                      let correctanswer=jsonResponse.current.results[pointer].correct_answer
                      let incorrectAnswer1=jsonResponse.current.results[pointer].incorrect_answers[0]
                      let incorrectAnswer2=jsonResponse.current.results[pointer].incorrect_answers[1]
                      let incorrectAnswer3=jsonResponse.current.results[pointer].incorrect_answers[2]
                      let result=displayAnswerFormat(correctanswer,incorrectAnswer1,incorrectAnswer2,incorrectAnswer3)
                      updateShuffle(result)

                      option1.current.textContent=result[0]
                      option2.current.textContent=result[1]
                      option3.current.textContent=result[2]
                      option4.current.textContent=result[3]
                    }
                    else{
                      console.log("FINISHED!")
                      pointer=0
                    }

                    const setNull=null
                    answerRefUpdate(setNull)
                    chooseOption(setNull)

                    card.animate(
                      [
                        { transform:'translateX(70px) scale(.96)', opacity:0 },
                        { transform:'translateX(0) scale(1)', opacity:1 },
                      ],
                      { duration:380, easing:'cubic-bezier(.16,1,.3,1)' },
                    )
                  },260)
                },700)
              }
            }}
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
                max={approximateMax}
                className='w-full rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-base text-white outline-none transition placeholder:text-slate-400 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/30'
              />
              {questionCounts ? (
                <p className='text-xs text-slate-300'>
                  Approximate maximum for {difficulty}: {approximateMax}. The count includes all question types, so multiple-choice availability may be lower.
                </p>
              ) : countError ? (
                <p role='alert' className='text-xs text-red-300'>
                  {countError}. You can still try up to 50 questions.
                </p>
              ) : (
                <p className='text-xs text-slate-300'>
                  Loading approximate question availability…
                </p>
              )}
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
              disabled={isLoading}
              className='mt-2 w-full rounded-2xl bg-cyan-400 px-6 py-3 text-lg font-bold text-indigo-950 shadow-lg transition hover:bg-cyan-300 disabled:cursor-wait disabled:opacity-70'
              onClick={ async ()=> {
                setErrorMessage('')
                const requestedCount = Number(questionCount.current.value)
                if (!Number.isInteger(requestedCount) || requestedCount < 1 || requestedCount > 50) {
                  setErrorMessage('Enter a whole number between 1 and 50.')
                  return
                }
                if (requestedCount > approximateMax) {
                  setErrorMessage(
                    `The approximate maximum for ${difficulty} is ${approximateMax}. Choose a smaller number.`,
                  )
                  return
                }
                try {
                  setIsLoading(true)
                  jsonResponse.current=await fetchAPI(requestedCount, difficulty)
                  console.log(jsonResponse)
                  setQuizNotice(
                    jsonResponse.current.results.length < requestedCount
                      ? `You requested ${requestedCount} questions. The API could provide ${jsonResponse.current.results.length}, so this quiz will use that amount.`
                      : '',
                  )
                 introPage.current.style.display="none"
                 questionPage.current.style.display="flex"
                 let questionString=jsonResponse.current.results[pointer].question
                 questionRef.current.textContent=decodeHtmlEntities(questionString)
                 let correctanswer=jsonResponse.current.results[pointer].correct_answer
                 let incorrectAnswer1=jsonResponse.current.results[pointer].incorrect_answers[0]
                 let incorrectAnswer2=jsonResponse.current.results[pointer].incorrect_answers[1]
                 let incorrectAnswer3=jsonResponse.current.results[pointer].incorrect_answers[2]
                 let result=displayAnswerFormat(correctanswer,incorrectAnswer1,incorrectAnswer2,incorrectAnswer3)
                updateShuffle(result);
                 option1.current.textContent=result[0]
                 option2.current.textContent=result[1]
                 option3.current.textContent=result[2]
                 option4.current.textContent=result[3]
                } catch (error) {
                  setErrorMessage(
                    error instanceof Error ? error.message : 'Unable to start the quiz',
                  )
                } finally {
                  setIsLoading(false)
                }
              }}
            >
              {isLoading ? 'Checking availability…' : 'Press Play'}
            </button>
            {errorMessage && (
              <p role='alert' className='text-sm font-medium text-red-300'>
                {errorMessage}
              </p>
            )}
          </div>
        </section>
      </main>
    </>
  )
}

export default App
