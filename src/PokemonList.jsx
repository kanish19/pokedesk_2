import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useStore } from "./store";

function PokemonList() {
  const { darkMode, toggleDarkMode } = useStore();
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");

  const { data: pokemon, isLoading, error } = useQuery({
    queryKey: ["pokemonList"],
    queryFn: async () => {
      const res = await axios.get(
        "https://pokeapi.co/api/v2/pokemon?limit=50"
      );

      const results = res.data.results;

      // Fetch details for types
      const detailedData = await Promise.all(
        results.map(async (p) => {
          const detail = await axios.get(p.url);
          return detail.data;
        })
      );

      return detailedData;
    },
  });

  if (isLoading)
    return (
      <div className="flex h-screen items-center justify-center font-bold text-red-500">
        Loading Pokédex...
      </div>
    );

  if (error)
    return (
      <div className="text-center mt-10 text-red-500 font-bold">
        Something went wrong.
      </div>
    );

  // Filter logic
  const filteredPokemon = pokemon
    .filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((p) =>
      typeFilter === "all"
        ? true
        : p.types.some((t) => t.type.name === typeFilter)
    );

  return (
    <div className="max-w-7xl mx-auto p-6">

      {/* Header */}
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-5xl font-black">Pokédex</h1>
        <button
          onClick={toggleDarkMode}
          className="p-3 bg-red-600 text-white rounded-xl"
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
      </header>

      {/* Search + Filter */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">

        {/* Search */}
        <input
          type="text"
          placeholder="Search Pokémon..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 p-3 border rounded-xl shadow-sm"
        />

        {/* Type Filter */}
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="p-3 border rounded-xl shadow-sm"
        >
          <option value="all">All Types</option>
          <option value="fire">Fire</option>
          <option value="water">Water</option>
          <option value="grass">Grass</option>
          <option value="electric">Electric</option>
          <option value="psychic">Psychic</option>
          <option value="ice">Ice</option>
          <option value="dragon">Dragon</option>
          <option value="dark">Dark</option>
          <option value="fairy">Fairy</option>
          <option value="fighting">Fighting</option>
          <option value="poison">Poison</option>
          <option value="ground">Ground</option>
          <option value="flying">Flying</option>
          <option value="bug">Bug</option>
          <option value="rock">Rock</option>
          <option value="ghost">Ghost</option>
          <option value="steel">Steel</option>
          <option value="normal">Normal</option>
        </select>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {filteredPokemon.map((p) => (
          <Link
            to={`/pokemon/${p.name}`}
            key={p.id}
            className="p-4 bg-white rounded-2xl shadow-md hover:-translate-y-2 transition"
          >
            <img
              src={
                p.sprites.other["official-artwork"].front_default
              }
              alt={p.name}
              className="w-full"
            />
            <p className="mt-3 text-center font-bold capitalize">
              {p.name}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default PokemonList;