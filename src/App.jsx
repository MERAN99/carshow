import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import MobileDrawer from './components/MobileDrawer'
import Footer from './components/Footer'
import Home from './pages/Home'
import CarDetails from './pages/CarDetails'

function App() {
    const [isDrawerOpen, setIsDrawerOpen] = useState(false)

    const toggleDrawer = () => {
        setIsDrawerOpen(!isDrawerOpen)
    }

    const closeDrawer = () => {
        setIsDrawerOpen(false)
    }

    return (
        <Router>
            <div className="min-h-screen flex flex-col bg-background-dark text-text-silver">
                <Header onMenuClick={toggleDrawer} />
                <MobileDrawer isOpen={isDrawerOpen} onClose={closeDrawer} />

                <main className="flex-grow">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/car/:id" element={<CarDetails />} />
                    </Routes>
                </main>

                <Footer />
            </div>
        </Router>
    )
}

export default App
