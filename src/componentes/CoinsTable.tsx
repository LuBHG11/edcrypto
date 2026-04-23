import Coin from "./Coin"
import type { CoinInterface } from "../interfaces/Coin"

const CoinsTable = ({ coins }: { coins: CoinInterface[] }) => {

    return (
        <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden border border-slate-200">
            <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                    <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Order</th>
                    <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Nombre</th>
                    <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Precio</th>
                    <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Cambio 24h</th>
                    <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Favorito</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
                {coins.map(coin => (
                    <Coin
                        key={coin.id}
                        id={coin.id}
                        name={coin.name}
                        symbol={coin.symbol}
                        current_price={coin.current_price}
                        price_change_percentage_24h={coin.price_change_percentage_24h}
                        image={coin.image}
                    />
                ))}
            </tbody>
        </table>
    )
}

export default CoinsTable