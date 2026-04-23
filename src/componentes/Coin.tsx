import { useState } from "react"
import type { CoinInterface } from "../interfaces/Coin"
import { Link } from "react-router-dom"

const Coin = ({ id, name, symbol, current_price, price_change_percentage_24h, image }: CoinInterface) => {

    const [isFavorite, setIsFavorite] = useState<boolean>(() => {
        const favorites = JSON.parse(localStorage.getItem("favorites") || "[]")
        return favorites.includes(id)
    })

    const handleFavorites = () => {
        const favorites = JSON.parse(localStorage.getItem("favorites") || "[]")
        if (isFavorite) {
            // Eliminar de favoritos
            const newFavorites = favorites.filter((favId: string | number) => favId !== id)
            localStorage.setItem("favorites", JSON.stringify(newFavorites))
        } else {
            // Añadir a favoritos
            if (!favorites.includes(id)) {
                localStorage.setItem("favorites", JSON.stringify([...favorites, id]))
            }
        }
        setIsFavorite(!isFavorite)
    }
    return (
        <tr className="coin-card hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-0">
            <td className="p-4 align-middle text-sm font-medium text-slate-500">{id}</td>
            <td className="p-4 align-middle flex items-center gap-3">
                <img
                    src={image} alt={symbol}
                    className="w-10 h-10 rounded-full"
                    onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        e.currentTarget.nextElementSibling?.classList.remove('hidden');
                    }}
                />
                <Link to={`/coin/${id}`} className="flex items-center gap-2">
                    <div className="flex flex-col text-left">
                        <span className="font-semibold text-slate-900 leading-tight">{name}</span>
                        <span className="text-sm text-slate-500 font-medium">{symbol}</span>
                    </div>
                </Link>
            </td>
            <td className="p-4 align-middle font-medium text-slate-800">{current_price}</td>
            <td className="p-4 align-middle font-medium text-slate-800">{price_change_percentage_24h?.toFixed(2)}%</td>
            <td className="p-4 align-middle">
                <button onClick={handleFavorites} className="text-sm text-blue-600 hover:text-blue-800 font-semibold focus:outline-none transition-colors">
                    {
                        isFavorite ? "Eliminar de favoritos" : "Añadir a favoritos"
                    }
                </button></td>
        </tr>
    )
}

export default Coin
