import { useContext } from 'react'
import { ThemeContext } from './context/ThemeContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'

const App = () => {
  const [theme] = useContext(ThemeContext)
  return (
    <div className={theme}>
      <Navbar />
      <Hero />
    </div>
  )
}

export default App
