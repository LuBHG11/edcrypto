import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { COINGECKO_API_KEY, URL_API, URL_COINS } from "../constants/api"
import Spinner from "./Spinner"
import type { CoinFullInterface } from "../interfaces/Coin"


const CoinContainer = () => {
    const [coin, setCoin] = useState<CoinFullInterface | null>(null)
    const [loading, setLoading] = useState(true)
    const { id } = useParams()


    useEffect(() => {
        fetch(`${URL_API}${URL_COINS}&x_cg_demo_api_key=${COINGECKO_API_KEY}&ids=${id}`)
            .then(response => response.json())
            .then(data => {
                setCoin(data[0])
                setLoading(false)
            })
            .catch(error => {
                console.error("Error al obtener los datos:", error)
                setLoading(false)
            })
    }, [id])

    if (loading) {
        return <Spinner />
    }

    if (!coin) {
        return <div className="text-center mt-8 text-slate-500 text-lg font-medium">No se encontró la moneda</div>;
    }

    return (
        <div className="w-full max-w-7xl mx-auto p-4 md:p-8 animate-[fadeIn_0.6s_ease-out] flex flex-col gap-6">
            <style>{`
                @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
            `}</style>

            {/* Hero Section */}
            <div className="bg-white rounded-2xl p-6 md:p-10 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
                <div className="flex flex-col md:flex-row items-center md:items-start gap-8 w-full">
                    <div className="shrink-0">
                        <img src={coin.image} alt={coin.name} className="w-24 h-24 md:w-32 md:h-32 object-contain hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="flex flex-col items-center md:items-start text-center md:text-left flex-1">
                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-2">
                            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">{coin.name}</h1>
                            <span className="px-3 py-1 bg-gray-50 text-gray-600 font-semibold rounded-lg text-sm uppercase tracking-wider border border-gray-200">
                                {coin.symbol}
                            </span>
                            <span className="px-3 py-1 bg-blue-50 text-blue-700 font-semibold rounded-lg text-sm border border-blue-100">
                                Rank #{coin.market_cap_rank}
                            </span>
                        </div>
                        <div className="flex w-full flex-col md:flex-row items-center justify-between mt-6">
                            <div className="flex flex-col items-center md:items-start">
                                <span className="text-4xl md:text-5xl font-bold text-gray-900">
                                    {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(coin.current_price)}
                                </span>
                                <div className={`flex items-center gap-2 font-medium text-lg mt-2 ${coin.price_change_percentage_24h > 0 ? 'text-green-600' : 'text-red-600'}`}>
                                    <span>{coin.price_change_percentage_24h > 0 ? '▲' : '▼'}</span>
                                    <span>{Math.abs(coin.price_change_percentage_24h).toFixed(2)}% (24h)</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Grid Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard title="Market Cap" value={new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(coin.market_cap)} />
                <StatCard title="24h Volume" value={new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(coin.total_volume)} />
                <StatCard title="24h High" value={new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(coin.high_24h)} />
                <StatCard title="24h Low" value={new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(coin.low_24h)} />
            </div>

            {/* Sub-grid for supply & historical */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Supply Info */}
                <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex flex-col gap-6 hover:shadow-md transition-shadow duration-300">
                    <h3 className="text-lg font-semibold text-gray-800 border-b border-gray-100 pb-4">
                        Supply Metrics
                    </h3>
                    <div className="space-y-6 mt-2">
                        <ProgressRow label="Circulating Supply" value={coin.circulating_supply} max={coin.total_supply || coin.circulating_supply} color="bg-blue-600" />
                        <ProgressRow label="Total Supply" value={coin.total_supply} max={coin.max_supply || coin.total_supply} color="bg-gray-400" />
                        <ProgressRow label="Max Supply" value={coin.max_supply} max={coin.max_supply} color="bg-gray-300" />
                    </div>
                </div>

                {/* Historical Info */}
                <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex flex-col gap-6 hover:shadow-md transition-shadow duration-300">
                    <h3 className="text-lg font-semibold text-gray-800 border-b border-gray-100 pb-4">
                        Historical Milestones
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 h-full mt-2">
                        <div className="flex flex-col group">
                            <p className="text-gray-500 font-medium text-sm mb-1">
                                All-Time High
                            </p>
                            <p className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                                {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(coin.ath)}
                            </p>
                            <p className={`text-sm font-medium mt-1 ${coin.ath_change_percentage > 0 ? 'text-green-600' : 'text-red-500'}`}>
                                {coin.ath_change_percentage.toFixed(2)}% from ATH
                            </p>
                            <p className="text-xs text-gray-400 mt-2">
                                {coin.ath_date ? new Date(coin.ath_date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) : 'N/A'}
                            </p>
                        </div>
                        <div className="flex flex-col group">
                            <p className="text-gray-500 font-medium text-sm mb-1">
                                All-Time Low
                            </p>
                            <p className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                                {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(coin.atl)}
                            </p>
                            <p className={`text-sm font-medium mt-1 ${coin.atl_change_percentage > 0 ? 'text-green-600' : 'text-red-500'}`}>
                                +{new Intl.NumberFormat('en-US').format(Math.round(coin.atl_change_percentage || 0))}% from ATL
                            </p>
                            <p className="text-xs text-gray-400 mt-2">
                                {coin.atl_date ? new Date(coin.atl_date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) : 'N/A'}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex justify-center mt-2 pb-6">
                <span className="text-gray-400 text-xs font-medium">
                    Last updated: {coin.last_updated ? new Date(coin.last_updated).toLocaleString() : 'N/A'}
                </span>
            </div>
        </div>
    )
}

const StatCard = ({ title, value }: { title: string, value: string | number | undefined }) => (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300 flex flex-col justify-center gap-1">
        <p className="text-gray-500 font-medium text-sm">{title}</p>
        <p className="text-xl font-bold text-gray-900 truncate" title={String(value ?? 'N/A')}>{value ?? 'N/A'}</p>
    </div>
)

const ProgressRow = ({ label, value, max, color }: { label: string, value: number | null | undefined, max: number | null | undefined, color: string }) => {
    const formatNumber = (val: number | null | undefined) => val ? new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(val) : '∞'
    const percentage = (value && max) ? Math.min((value / max) * 100, 100) : (value ? 100 : 0)

    return (
        <div className="flex flex-col gap-2">
            <div className="flex justify-between items-end">
                <span className="text-gray-600 font-medium text-sm">{label}</span>
                <span className="text-gray-900 font-semibold text-sm">{formatNumber(value)}</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                <div
                    className={`${color} h-2 rounded-full transition-all duration-1000 ease-out`}
                    style={{ width: `${percentage}%` }}
                ></div>
            </div>
        </div>
    )
}

export default CoinContainer