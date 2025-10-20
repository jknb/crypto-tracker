import { Route,Routes } from "react-router-dom";

import { Header } from "./components/Header";
import { CoinDetail } from "./features/markets/CoinDetail";
import { CoinsList } from "./features/markets/CoinsList";
import GlobalStyles from "./styles/GlobalStyles";

function App() {
  return (
    <>
      <GlobalStyles />
      <Header
        homeTitle={"Crypto Tracker"}
        navLinks={[{ to: "/", label: "Markets" }]}
      />
      <Routes>
        <Route path="/" element={<CoinsList />} />
        <Route path="/coin/:id" element={<CoinDetail />} />
      </Routes>
    </>
  );
}

export default App;
