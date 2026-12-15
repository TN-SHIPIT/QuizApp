import { useState ,useRef} from 'react'
import './App.css'
import { fetchAPI } from './HttpClient'
let pointer=0
function App() {
  const [difficulty, setDifficulty] = useState('easy')
  const questionCount=useRef(null)
  const introPage=useRef(null) 
  const questionPage=useRef(null)
  let  [question ,updateQuestion]=useState("")
  const questionRef=useRef(null)
   
  return (
    <>
       <main ref={questionPage} className='hidden h-screen flex-col items-center justify-center gap-10 border-black border-5 rounded-xl'>

        <div id='question'className='flex flex-col item-center justify-center  w-full h-[50px]  pt-20 pb-5  bg-red-500 border-black border-2 rounded-xl'>
         <p ref={questionRef}></p>
        </div>
        <div className='flex flex-col item-center justify-center  w-full h-[50px]  pb-40 bg-red-500 border-black border-2 rounded-xl'></div>
        <button type='button' className='rounded-xl border-2 bg-blue-500 pr-10 pt-3 pb-3 pl-10 text-xl text-white'>Next</button>
  
      </main>
      <main ref={introPage} className='flex h-screen flex-col items-center justify-center gap-6'>
        <h1 className='text-center text-7xl'>
          Computing<br />
          Quiz
        </h1>

        <div className='flex w-72 flex-col gap-2'>
          <label htmlFor='question-count'>No of Questions</label>
          <input
            id='question-count'
            ref={questionCount}
            type='number'
            min={1}
            max={50}
            className='w-full rounded-md border border-gray-400 bg-white px-3 py-2 text-base text-gray-900'
          />
        </div>

        <div className='flex w-72 flex-col gap-2'>
          <label htmlFor='difficulty'>Select Difficulty Level</label>
          <select
            id='difficulty'
            value={difficulty}
            onChange={(event) => setDifficulty(event.target.value)}
            className='w-full rounded-md border border-gray-400 bg-white px-3 py-2 text-base text-gray-900'
          >
            <option value='easy'>Easy</option>
            <option value='medium'>Medium</option>
            <option value='hard'>Hard</option>
          </select>
        </div>

        <button
          type='button'
          className='rounded-full border-2 bg-blue-500 p-2 text-white'
          onClick={ async ()=> {
            const jsonResponse=await fetchAPI(questionCount.current.value, difficulty)
             introPage.current.style.display="none"
             console.log(jsonResponse)
             questionPage.current.style.display="flex"
             let questionString=jsonResponse.results[pointer].question
            
             questionRef.current.innerText=questionString     
          

          }}
        >
          Press Play
        </button>
      </main>
    </>
  )
}

export default App
