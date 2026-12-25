import { useState } from 'react'

import Counter from './tasks/01-counter/Counter'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Counter/>
    </>
  )
}

export default App

