import './App.css'
import { Routes, Route } from 'react-router-dom'
import Header from './components/header';
import Footer from './components/footer';
import HomePage from './pages/HomePage'

function App() {
  return (
    <>
    <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
