export interface CoinInterface {
    id: number;
    name: string;
    symbol: string;
    current_price: number;
    price_change_percentage_24h: number;
    image: string;
}

export interface CoinFullInterface {
    id: string;
    name: string;
    symbol: string;
    current_price: number;
    price_change_percentage_24h: number;
    image: string;
    market_cap: number;
    total_volume: number;
    high_24h: number;
    low_24h: number;
    ath: number;
    ath_date: string;
    atl: number;
    atl_date: string;
    circulating_supply: number;
    max_supply: number | null;
    description: string;
    genesis_date: string | null;
    sentiment_votes_up: number;
    sentiment_votes_down: number;
    ath_change_percentage: number;
    atl_change_percentage: number;
    market_cap_rank: number;
    total_supply: number;
    last_updated: string;
}