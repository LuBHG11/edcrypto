import { BrowserRouter, Routes, Route } from "react-router-dom"
import Layout from "./componentes/Layout"
import CoinsContainer from "./componentes/CoinsContainer"
import NotFound from "./componentes/NotFound"
import WatchlistContainer from "./componentes/WatchlistContainer"
import CoinContainer from "./componentes/CoinCointainer"

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<CoinsContainer />} />
          <Route path="watchlist" element={<WatchlistContainer />} />
          <Route path="coin/:id" element={<CoinContainer />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )

}

export default App