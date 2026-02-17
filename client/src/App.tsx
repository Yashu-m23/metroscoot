import { ThemeProvider } from './design-system/theme'
import { Showcase } from './pages/Showcase'
import './App.css'

function App() {
  return (
    <ThemeProvider>
      <Showcase />
    </ThemeProvider>
  )
}

export default App
