import { useState } from "react";
import Sidebar from "../components/Sidebar";

const robots = [
  {
    id: 1,
    name: "Robo War Bot Standard",
    price: "₹85,000",
    category: "Combat",
    emoji: "⚔️",
    desc: "Entry-level combat robot.",
  },
  {
    id: 2,
    name: "Robo War Bot Pro",
    price: "₹1,40,000",
    category: "Combat",
    emoji: "⚔️",
    desc: "Professional combat robot.",
  },
  {
    id: 3,
    name: "Titan Crusher",
    price: "₹1,75,000",
    category: "Combat",
    emoji: "🦾",
    desc: "Heavy-weight champion.",
  },
  {
    id: 4,
    name: "NanoDestroyer Mini",
    price: "₹45,000",
    category: "Combat",
    emoji: "💥",
    desc: "Compact combat robot.",
  },
  {
    id: 5,
    name: "Robo Race Bot Standard",
    price: "₹60,000",
    category: "Racing",
    emoji: "🏎️",
    desc: "High-speed racing robot.",
  },
  {
    id: 6,
    name: "Robo Race Bot Turbo",
    price: "₹95,000",
    category: "Racing",
    emoji: "🏎️",
    desc: "Turbo-charged racing bot.",
  },
  {
    id: 7,
    name: "SpeedDroid X1",
    price: "₹1,10,000",
    category: "Racing",
    emoji: "⚡",
    desc: "Pro-level racer.",
  },
  {
    id: 8,
    name: "SkyGuard Patrol Bot",
    price: "₹2,20,000",
    category: "Surveillance",
    emoji: "🛡️",
    desc: "24/7 patrol robot.",
  },
  {
    id: 9,
    name: "CargoMover Bot",
    price: "₹3,50,000",
    category: "Industrial",
    emoji: "📦",
    desc: "Heavy-duty warehouse robot.",
  },
  {
    id: 10,
    name: "RoboKit Junior",
    price: "₹8,500",
    category: "Educational",
    emoji: "🎒",
    desc: "DIY kit for kids.",
  },
];

const Search = () => {
  const [query, setQuery] = useState("");

  const filtered = query.trim()
    ? robots.filter(
        (r) =>
          r.name.toLowerCase().includes(query.toLowerCase()) ||
          r.category.toLowerCase().includes(query.toLowerCase()),
      )
    : [];

  return (
    <div className="chat-layout">
      <Sidebar />
      <main className="chat-main">
        <div className="catalog-header">
          <h1 className="panel-title">Search Robots</h1>
          <p className="panel-subtitle">Find by name or category</p>
        </div>

        <div className="search-input-wrap">
          <span className="material-symbols-rounded search-icon-input">
            search
          </span>
          <input
            type="text"
            className="search-input"
            placeholder="e.g. Robo Race Bot, Combat, Industrial..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button className="search-clear" onClick={() => setQuery("")}>
              <span className="material-symbols-rounded">close</span>
            </button>
          )}
        </div>

        <div className="search-results">
          {query && filtered.length === 0 && (
            <p className="no-results">No robots found for "{query}"</p>
          )}
          {filtered.map((r) => (
            <div key={r.id} className="search-result-card">
              <span className="result-emoji">{r.emoji}</span>
              <div className="result-info">
                <h3>{r.name}</h3>
                <p>{r.desc}</p>
              </div>
              <div className="result-right">
                <span className="product-price">{r.price}</span>
                <span
                  className={`product-category cat-${r.category.toLowerCase()}`}
                >
                  {r.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Search;
