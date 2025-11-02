// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import { useState } from 'react';
import './App.css'
// import { Counter } from './components/Counter';
// import { EffectDemo } from './components/EffectDemo';
import { EffectTimer } from './components/EffectTimer';


function App() {

  const [showTimer, setShowTimer] = useState(true);

  return (
    <>
      <h1>Contador uwu</h1>
      <button onClick={()=> setShowTimer(!showTimer)} >
        {showTimer ? 'Ocultar' : 'Mostrar'} timer
      </button>
      { showTimer && <EffectTimer /> }
    </>
  )
}

export default App
