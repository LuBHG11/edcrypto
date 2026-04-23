import { Link } from "react-router-dom"

const Header = () => {
    return (
        <header className="sticky top-0 z-50 flex justify-between items-center px-8 py-5 bg-slate-900/80 backdrop-blur-md border-b border-white/10 text-white shadow-xl">
            <Link to="/" className="flex items-center gap-3 cursor-pointer group">
                {/* Logo Icon */}
                <div className="relative w-11 h-11 flex justify-center items-center rounded-full bg-gradient-to-tr from-blue-500 via-indigo-500 to-purple-600 p-[2px] shadow-[0_0_15px_rgba(99,102,241,0.4)] transition-all duration-300 group-hover:scale-110 group-hover:rotate-12 group-hover:shadow-[0_0_25px_rgba(99,102,241,0.6)]">
                    <div className="w-full h-full bg-slate-900 rounded-full flex items-center justify-center relative overflow-hidden">
                        {/* Glow effect inside */}
                        <div className="absolute inset-0 bg-indigo-500/20 blur-md"></div>
                        <svg className="w-6 h-6 text-indigo-400 relative z-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                    </div>
                </div>

                {/* Typography */}
                <div className="flex flex-col">
                    <span className="text-xl font-black tracking-tight text-white leading-none">
                        Crypto<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Board</span>
                    </span>
                    <span className="text-[0.65rem] text-slate-400 font-medium tracking-[0.2em] uppercase leading-none mt-1 group-hover:text-indigo-300 transition-colors duration-300">
                        Market Tracker Lu
                    </span>
                </div>
            </Link>

            <nav className="flex items-center gap-8 font-medium text-sm tracking-widest uppercase">
                <Link to="/" className="relative text-slate-300 hover:text-white transition-colors duration-300 group py-2">
                    Overview
                </Link>
                <Link to="/watchlist" className="relative text-slate-300 hover:text-white transition-colors duration-300 group py-2">
                    Watchlist
                </Link>
            </nav>
        </header>
    )
}

export default Header