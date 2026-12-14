import { useState ,useRef} from 'react'
import './App.css'
import { fetchAPI } from './HttpClient'

function App() {
  const [difficulty, setDifficulty] = useState('easy')
  const questionCount=useRef(null)


  return (
    <main className='flex h-screen flex-col items-center justify-center gap-6'>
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
        onClick={() => fetchAPI(questionCount.current.value, difficulty)}
      >
        Press Play
      </button>
    </main>
  )
}

export default App
