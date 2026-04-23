import { useState, useRef, useEffect } from "react"
import type { CoinInterface } from "../interfaces/Coin"
import CoinsTable from "./CoinsTable"
import CoinsNotFound from "./CoinsNotFound"
import { COINGECKO_API_KEY, URL_API, URL_COINS } from "../constants/api"

const CoinsContainer = () => {

    const [coinsList, setCoinsList] = useState<CoinInterface[]>([])
    const [coinsListOriginal, setCoinsListOriginal] = useState<CoinInterface[]>([])
    const [isLoading, setIsLoading] = useState<boolean>(true)
    const [error, setError] = useState<string | null>(null)
    const searchInput = useRef<HTMLInputElement>(null)

    useEffect(() => {
        fetch(`${URL_API}${URL_COINS}&x_cg_demo_api_key=${COINGECKO_API_KEY}`)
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

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center py-24 w-full">
                <div className="relative flex items-center justify-center w-24 h-24 mb-6">
                    {/* Anillo base suave */}
                    <div className="absolute inset-0 border-4 border-slate-100/50 rounded-full"></div>

                    {/* Anillo principal (gira normal) */}
                    <div className="absolute inset-0 border-4 border-transparent border-t-blue-500 border-r-blue-500 rounded-full animate-spin drop-shadow-md"></div>

                    {/* Anillo medio (gira al revés, más lento) */}
                    <div className="absolute inset-3 border-4 border-transparent border-b-purple-500 rounded-full animate-spin [animation-direction:reverse] [animation-duration:1.5s] drop-shadow-md"></div>

                    {/* Anillo interior (gira rápido, color esmeralda) */}
                    <div className="absolute inset-6 border-4 border-transparent border-l-emerald-400 rounded-full animate-spin [animation-duration:0.8s]"></div>

                    {/* Núcleo central pulsante */}
                    <div className="absolute w-3 h-3 bg-blue-600 rounded-full animate-pulse shadow-[0_0_15px_4px_rgba(37,99,235,0.4)]"></div>
                </div>

                <h3 className="text-lg font-semibold text-slate-700 animate-pulse tracking-wide">
                    Cargando...
                </h3>
                <p className="text-sm text-slate-400 mt-1">Sincronizando información en tiempo real</p>
            </div>
        )
    }

    if (error) {
        return <div className="text-red-500 flex flex-col items-center justify-center py-24 w-full">{error}</div>
    }

    return (
        <>
            <div className="mb-6">
                <input
                    type="text"
                    placeholder="Buscar criptomonedas..."
                    ref={searchInput}
                    onChange={handleSearch}
                    className="w-full sm:max-w-md px-4 py-2 bg-white border border-slate-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-slate-700"
                />

                {
                    coinsList.length > 0 ?
                        <CoinsTable coins={coinsList} /> :
                        <CoinsNotFound />
                }
            </div>
        </>
    )
}

export default CoinsContainer