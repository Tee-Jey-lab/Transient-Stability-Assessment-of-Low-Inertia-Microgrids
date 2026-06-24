import { useState, useEffect, useRef } from "react";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import Homepage from "./Home";
import SimulatePage from "./Simulator";
import AboutPage from "./About";
import Footer from "./Footer";
import './App.css'

const pages = [
  { label: 'Home', path: '/' },
  { label: 'Simulate', path: '/simulate' },
  { label: 'About', path: '/about' },
]

function Layout() {
    const [dropdown, setDropdown] = useState(true)
    const dropdownRef = useRef(null)
    const location = useLocation()

    useEffect(() => {
        function handleClick(e) {
        if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
            setDropdown(true)
        }
        }
        document.addEventListener('mousedown', handleClick)
        return () => document.removeEventListener('mousedown', handleClick)
    }, [])

    const isSimulate = location.pathname === '/simulate'

    return (
        <main className="flex flex-col">
            <header className="bg-[#07191E] shadow-2xl relative z-40">
                <div className="border p-2 ring">
                    <div className="flex justify-between items-center">
                        <div className="flex gap-2 items-center">
                            <img src="public\WhatsApp Image 2026-06-18 at 15.11.29.jpeg" className="rounded-tl-2xl rounded-br-2xl w-15 h-10" alt="logo" />
                            <h1 className="text-xl font-bold text-lime-400">Tee-Jey Labs</h1>
                        </div>

                        <div className="relative sm:hidden" ref={dropdownRef}>
                            <button
                                className="hover:bg-[#051219] px-1 rounded-lg"
                                onClick={(e) => { e.stopPropagation(); setDropdown(!dropdown) }}
                            >
                                <svg className="w-9 text-lime-400 pt-1" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M4.5 9h15m-15 6h15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                                </svg>
                            </button>
                            <div hidden={dropdown} className="absolute z-50 border right-0 top-10 bg-slate-800 p-1 rounded-xl min-w-[120px]">
                                <ul className="flex flex-col gap-1">
                                {pages.map((p) => (
                                    <li key={p.label}>
                                    <Link
                                        to={p.path}
                                        className={`${location.pathname === p.path ? 'curr-page' : ''} block hover:bg-slate-900 p-1 rounded-md cursor-pointer text-emerald-300 font-semibold`}
                                        onClick={() => setDropdown(true)}
                                    >
                                        {p.label}
                                    </Link>
                                    </li>
                                ))}
                                </ul>
                            </div>
                        </div>

                        <div className="hidden sm:flex gap-5 font-semibold text-lg text-lime-300 items-center">
                            {pages.map((p) => (
                                <Link
                                    key={p.label}
                                    to={p.path}
                                    className={`${location.pathname === p.path ? 'curr-page' : ''} hover:text-lime-400 rounded-md cursor-pointer`}
                                >
                                {p.label}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </header>

            <main className={`flex-1 bg-fixed ${location.pathname === '/' ? 'bg-grid-home' : ''}`}>
                <Routes>
                <Route path="/" element={<Homepage />} />
                <Route path="/simulate" element={<SimulatePage />} />
                <Route path="/about" element={<AboutPage />} />
                </Routes>
            </main>

            {!isSimulate && <Footer />}
        </main>
    )
}

function App() {
    return (
        <BrowserRouter>
        <Layout />
        </BrowserRouter>
    )
}

export default App;