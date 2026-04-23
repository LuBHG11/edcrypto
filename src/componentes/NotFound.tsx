import { Link } from "react-router-dom"

const NotFound = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] w-full text-center px-4 relative overflow-hidden">
            {/* Elementos ambientales de criptomonedas flotantes */}
            <div className="absolute md:top-20 top-10 left-[15%] text-2xl md:text-4xl animate-bounce [animation-duration:4s] opacity-50 drop-shadow-lg">🪙</div>
            <div className="absolute bottom-32 right-[20%] text-2xl md:text-3xl animate-bounce [animation-duration:3.2s] opacity-50 drop-shadow-lg [animation-delay:1s]">💎</div>
            <div className="absolute top-[30%] right-[10%] text-4xl animate-pulse [animation-duration:2.5s] opacity-40 drop-shadow-md">📉</div>
            <div className="absolute bottom-[20%] left-[10%] text-3xl md:text-5xl animate-bounce [animation-duration:5s] opacity-30 drop-shadow-md">🚀</div>

            <div className="relative w-full max-w-lg flex items-center justify-center mb-4">
                {/* Gran texto de fondo 404 */}
                <h1 className="text-[9rem] md:text-[14rem] font-black text-slate-100 drop-shadow-sm select-none relative z-0 tracking-tighter">
                    404
                </h1>

                {/* Moneda de Bitcoin gigante flotante */}
                <div className="absolute inset-0 flex items-center justify-center z-10 animate-bounce [animation-duration:2.5s]">
                    <div className="relative w-32 h-32 md:w-48 md:h-48 bg-gradient-to-br from-yellow-300 via-yellow-500 to-yellow-600 rounded-full border-[6px] md:border-[10px] border-yellow-200 shadow-[0_10px_40px_rgba(234,179,8,0.5),inset_0_0_20px_rgba(161,98,7,0.8)] flex items-center justify-center drop-shadow-2xl">
                        {/* Anillo interior que gira lentamente para mayor sofisticación */}
                        <div className="absolute inset-2 md:inset-3 border-2 border-yellow-700/30 border-dashed rounded-full animate-[spin_10s_linear_infinite]"></div>
                        <span className="text-6xl md:text-8xl font-serif font-bold text-yellow-100 drop-shadow-[0_4px_4px_rgba(161,98,7,0.8)]">
                            ₿
                        </span>
                    </div>
                </div>
            </div>

            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 mt-2 tracking-tight">
                ¡Transacción Fallida!
            </h2>

            <p className="text-lg text-slate-500 mt-4 max-w-md mx-auto leading-relaxed">
                Este bloque no se encuentra en la cadena. Parece que la página hizo un <span className="font-semibold text-red-500">rug pull</span> o los mineros rechazaron la ruta.
            </p>

            <Link
                to="/"
                className="mt-8 px-8 py-4 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-white font-bold rounded-full shadow-lg hover:shadow-xl hover:shadow-orange-500/30 hover:-translate-y-1 active:translate-y-0 transition-all duration-300 flex items-center gap-3 overflow-hidden group relative"
            >
                {/* Efecto de brillo de rayo de luz que cruza el botón */}
                <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-[200%] transition-transform duration-700 ease-in-out"></div>
                <span className="relative z-10 group-hover:scale-125 transition-transform duration-300">📈</span>
                <span className="relative z-10">Volver al mercado</span>
            </Link>
        </div>
    )
}

export default NotFound