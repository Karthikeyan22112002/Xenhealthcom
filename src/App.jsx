import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Cart from './components/Cart'
import BillGenerator from './components/BillGenerator'
import { CartProvider } from './context/CartContext'
import { useState } from 'react'


import HomePage from './pages/HomePage'
import DiabetesPage from './pages/DiabetesPage'
import HeartCarePage from './pages/HeartCarePage'
import PainReliefPage from './pages/PainReliefPage'
import VitaminsPage from './pages/VitaminsPage'

function App() {
  const [showCart, setShowCart] = useState(false)
  const [showBill, setShowBill] = useState(false)

  return (
    <CartProvider>
      <Router>
        <div className="App">
          <Header setShowCart={setShowCart} />
          
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/category/diabetes" element={<DiabetesPage />} />
            <Route path="/category/heart-care" element={<HeartCarePage />} />
            <Route path="/category/pain-relief" element={<PainReliefPage />} />
            <Route path="/category/vitamins" element={<VitaminsPage />} />
          </Routes>

          {showCart && <Cart setShowCart={setShowCart} setShowBill={setShowBill} />}
          {showBill && <BillGenerator setShowBill={setShowBill} />}
          <Footer />
        </div>
      </Router>
    </CartProvider>
  )
}

export default App