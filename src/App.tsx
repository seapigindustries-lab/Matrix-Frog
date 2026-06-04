import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import MatrixPage from './pages/MatrixPage'
import DailyPage from './pages/DailyPage'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<MatrixPage />} />
        <Route path="/daily" element={<DailyPage />} />
      </Route>
    </Routes>
  )
}

export default App
