import { Routes, Route } from "react-router-dom";
import { useStore } from "./store";
import PokemonList from "./PokemonList.jsx";
import PokemonDetail from "./PokemonDetail.jsx";

function App() {
  const darkMode = useStore((state) => state.darkMode);

  return (
    <div className={darkMode ? "bg-slate-950 text-white min-h-screen" : "bg-slate-50 text-slate-900 min-h-screen"}>
      <Routes>
        <Route path="/" element={<PokemonList />} />
        <Route path="/pokemon/:name" element={<PokemonDetail />} />
      </Routes>
    </div>
  );
}

export default App;
