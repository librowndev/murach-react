import { useState } from 'react'
import CountDisplay from './components/CountDisplay'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
        <h1>Mary's React App</h1>
        <div className="card">
            <button onClick={() => setCount((count) => count + 1)}>
                Increment count
            </button>
            <CountDisplay count={count} />
        </div>
    </>
  )
}

export default App
