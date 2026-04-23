import type { CoinInterface } from "../interfaces/Coin"

const coins: CoinInterface[] = [
    { id: 1, name: "Bitcoin", symbol: "BTC", current_price: 100000, price_change_percentage_24h: 10, image: 'BTC' },
    { id: 2, name: "Ethereum", symbol: "ETH", current_price: 100000, price_change_percentage_24h: 10, image: 'ETH' },
    { id: 3, name: "Litecoin", symbol: "LTC", current_price: 100000, price_change_percentage_24h: 10, image: "LTC" },
    { id: 4, name: "Bitcoin Cash", symbol: "BCH", current_price: 100000, price_change_percentage_24h: 10, image: "BCH" },
    { id: 5, name: "Ripple", symbol: "XRP", current_price: 100000, price_change_percentage_24h: 10, image: "XRP" },
    { id: 6, name: "Bitcoin SV", symbol: "BSV", current_price: 100000, price_change_percentage_24h: 10, image: "BSV" },
    { id: 7, name: "Bitcoin Cash SV", symbol: "BCHSV", current_price: 100000, price_change_percentage_24h: 10, image: "BCHSV" },
    { id: 8, name: "Bitcoin Cash ABC", symbol: "BCHABC", current_price: 100000, price_change_percentage_24h: 10, image: "BCHABC" },
    { id: 9, name: "Bitcoin Cash ABC", symbol: "BCHABC", current_price: 100000, price_change_percentage_24h: 10, image: "BCHABC" },
]
export default coins