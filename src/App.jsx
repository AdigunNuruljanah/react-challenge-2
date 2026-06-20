import { useState } from 'react'
import NameDisplayApp from './Component/NameDisplayApp'
/* 
    Date: 19/06/2026 
    Written By: Nurullahi Adigun
*/
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <NameDisplayApp />
      </section>
    </>
  )
}

export default App
