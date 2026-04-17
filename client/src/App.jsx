import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Chat from "./pages/Chat";
import Support from "./pages/Support";
import Catalog from "./pages/Catalog";
import Search from "./pages/Search";
import Orders from "./pages/Orders";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/support" element={<Support />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/search" element={<Search />} />
        <Route path="/order" element={<Orders />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
