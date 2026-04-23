import { useState, useRef, useEffect } from "react"
import type { CoinInterface } from "../interfaces/Coin"
import CoinsTable from "./CoinsTable"
import CoinsNotFound from "./CoinsNotFound"
import { COINGECKO_API_KEY, URL_API, URL_COINS } from "../constants/api"
import Spinner from "./Spinner"
import { Link } from "react-router-dom"

const WatchlistContainer = () => {

    const [coinsList, setCoinsList] = useState<CoinInterface[]>([])
    const [coinsListOriginal, setCoinsListOriginal] = useState<CoinInterface[]>([])
    const [isLoading, setIsLoading] = useState<boolean>(true)
    const [error, setError] = useState<string | null>(null)
    const searchInput = useRef<HTMLInputElement>(null)

    useEffect(() => {
        const favorites = JSON.parse(localStorage.getItem("favorites") || "[]")

        if (favorites.length === 0) {
            setCoinsListOriginal([])
            setCoinsList([])
            setIsLoading(false)
            return
        }

        fetch(`${URL_API}${URL_COINS}&x_cg_demo_api_key=${COINGECKO_API_KEY}&ids=${favorites.join(",")}`)
            .then(response => response.json())
            .then(data => {
                setCoinsListOriginal(data)
                setCoinsList(data)
            })
            .catch(error => {
                console.log("Error al obtener los datos", error)
                setError("Error al obtener los datos")
            })
            .finally(() => {
                setIsLoading(false)
            })
    }, [])


    const handleSearch = () => {
        const searchValue = searchInput.current?.value || ''
        const newCoinsList = coinsListOriginal.filter(coin => coin.name.toLowerCase().includes(searchValue.toLowerCase()))
        setCoinsList(newCoinsList)
    }

    const handleClearFavorites = () => {
        localStorage.removeItem("favorites")
        setCoinsList([])
        setCoinsListOriginal([])
    }

    if (isLoading) {
        return <Spinner />
    }

    if (error) {
        return <div className="text-red-500 flex flex-col items-center justify-center py-24 w-full">{error}</div>
    }

    if (coinsListOriginal.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-24 px-4 text-center animate-[fadeIn_0.5s_ease-out]">
                <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-6 border border-slate-100 shadow-sm border-dashed">
                    <svg className="w-10 h-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"></path>
                    </svg>
                </div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">No hay favoritos</h2>
                <p className="text-slate-500 max-w-md mx-auto mb-8">
                    Aún no has agregado ninguna criptomoneda a tu Watchlist. Explora el listado general y agrégalas para seguirlas aquí.
                </p>
                <Link to="/" className="px-6 py-2.5 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors shadow-sm hover:shadow-md">
                    Ir al Overview
                </Link>
            </div>
        )
    }

    return (
        <div className="flex flex-col gap-6 animate-[fadeIn_0.5s_ease-out]">
            <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4">
                <input
                    type="text"
                    placeholder="Buscar criptomonedas..."
                    ref={searchInput}
                    onChange={handleSearch}
                    className="w-full sm:max-w-md px-4 py-2.5 bg-white border border-slate-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-slate-700"
                />

                {coinsListOriginal.length > 0 && (
                    <button
                        onClick={handleClearFavorites}
                        className="group flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-red-600 bg-white border border-red-200 hover:border-red-500 hover:bg-red-500 hover:text-white rounded-xl shadow-sm transition-all duration-300 transform hover:-translate-y-1 hover:shadow-md active:scale-95 active:shadow-sm focus:outline-none"
                        title="Eliminar todos los favoritos"
                    >
                        <svg className="w-4 h-4 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                        </svg>
                        <span>Limpiar favoritos</span>
                    </button>
                )}
            </div>

            <div className="w-full mb-6">
                {
                    coinsList.length > 0 ?
                        <CoinsTable coins={coinsList} /> :
                        <CoinsNotFound />
                }
            </div>
        </div>
    )
}

export default WatchlistContainer