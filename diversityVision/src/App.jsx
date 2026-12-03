import './App.css'
import { BrowserRouter, Routes, Route  } from 'react-router-dom';
import Home from './pages/home.jsx'
import Racismo from './pages/racismo.jsx'
import Misogenia from './pages/misogenia.jsx'
import Homofobia from './pages/homofobia.jsx'
import Transfobia from './pages/transfobia.jsx'
function App() {
 

  return (
    <main>
      <BrowserRouter>
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/racismo" element={<Racismo />} />
          <Route path="/misogenia" element={<Misogenia />} />
          <Route path="/homofobia" element={<Homofobia />} />
          <Route path="/transfobia" element={<Transfobia />} />
        </Routes>
      </BrowserRouter>
    </main>
  )
}

export default App
