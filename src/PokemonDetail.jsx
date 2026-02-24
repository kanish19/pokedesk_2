import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const typeColors = {
  fire: "bg-red-500",
  water: "bg-blue-500",
  grass: "bg-green-500",
  electric: "bg-yellow-400",
  psychic: "bg-pink-500",
  ice: "bg-cyan-300",
  dragon: "bg-indigo-600",
  dark: "bg-gray-700",
  fairy: "bg-pink-300",
  fighting: "bg-orange-700",
  poison: "bg-purple-600",
  ground: "bg-yellow-600",
  flying: "bg-sky-400",
  bug: "bg-lime-500",
  rock: "bg-stone-500",
  ghost: "bg-violet-700",
  steel: "bg-gray-400",
  normal: "bg-gray-400",
};

function PokemonDetail() {
  const { name } = useParams();

  const { data: pokemon, isLoading, error } = useQuery({
    queryKey: ["pokemonDetail", name],
    queryFn: async () => {
      const res = await axios.get(
        `https://pokeapi.co/api/v2/pokemon/${name}`
      );
      return res.data;
    },
  });

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center text-2xl font-bold text-red-600 animate-pulse">
        Loading Pokémon...
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center mt-20 text-2xl font-bold text-red-600">
        Failed to load Pokémon.
      </div>
    );
  }

  const mainType = pokemon.types[0].type.name;
  const bgColor = typeColors[mainType] || "bg-gray-200";

  return (
    <div className={`min-h-screen ${bgColor} bg-opacity-20 p-6`}>
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl p-8">

        {/* Back Button */}
        <Link
          to="/"
          className="inline-block mb-6 px-4 py-2 bg-black text-white rounded-xl hover:opacity-80"
        >
          ← Back
        </Link>

        {/* Name */}
        <h1 className="text-5xl font-black capitalize text-center text-gray-900 mb-6">
          {pokemon.name}
        </h1>

        {/* Official Artwork */}
        <img
          src={
            pokemon.sprites.other["official-artwork"].front_default
          }
          alt={pokemon.name}
          className="mx-auto w-72 drop-shadow-2xl hover:scale-105 transition duration-300"
        />

        {/* Types */}
        <div className="flex justify-center gap-4 mt-6">
          {pokemon.types.map((t) => (
            <span
              key={t.type.name}
              className={`px-4 py-2 rounded-full text-white font-bold capitalize ${
                typeColors[t.type.name] || "bg-gray-500"
              }`}
            >
              {t.type.name}
            </span>
          ))}
        </div>

        {/* Base Stats Heading */}
        <h2 className="text-3xl font-extrabold text-center text-gray-900 mt-12 mb-6">
          Base Stats
        </h2>

        {/* Stats */}
        <div className="space-y-4">
          {pokemon.stats.map((stat) => (
            <div key={stat.stat.name}>
              <div className="flex justify-between text-gray-900 font-bold capitalize">
                <span>{stat.stat.name}</span>
                <span>{stat.base_stat}</span>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-3 mt-1">
                <div
                  className="bg-black h-3 rounded-full"
                  style={{
                    width: `${Math.min(stat.base_stat, 100)}%`,
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default PokemonDetail;