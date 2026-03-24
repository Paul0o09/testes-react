import './App.css'
import { useState } from 'react'
import Vendas from './assets/components/vendas'
import Login from './assets/components/Login'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  return (
    <>
      {isLoggedIn ? (
        <Vendas onLogout={() => setIsLoggedIn(false)} />
      ) : (
        <Login onLogin={() => setIsLoggedIn(true)} />
      )}
    </>
  )
}

export default App