import { useState } from "react";
import ProductCard from "../components/ProductCard";
import Sidebar from "../components/Sidebar";

const robots = [
  {
    id: 1,
    name: "Robo War Bot",
    variant: "Standard",
    price: "₹85,000",
    category: "Combat",
    emoji: "⚔️",
    desc: "Entry-level combat robot built for arena battles.",
  },
  {
    id: 2,
    name: "Robo War Bot",
    variant: "Pro",
    price: "₹1,40,000",
    category: "Combat",
    emoji: "⚔️",
    desc: "Professional combat robot with reinforced armor.",
  },
  {
    id: 3,
    name: "Titan Crusher",
    variant: "",
    price: "₹1,75,000",
    category: "Combat",
    emoji: "🦾",
    desc: "Heavy-weight champion with crushing claws.",
  },
  {
    id: 4,
    name: "NanoDestroyer",
    variant: "Mini",
    price: "₹45,000",
    category: "Combat",
    emoji: "💥",
    desc: "Compact combat robot for mini leagues.",
  },
  {
    id: 5,
    name: "Robo Race Bot",
    variant: "Standard",
    price: "₹60,000",
    category: "Racing",
    emoji: "🏎️",
    desc: "High-speed racing robot with precision steering.",
  },
  {
    id: 6,
    name: "Robo Race Bot",
    variant: "Turbo",
    price: "₹95,000",
    category: "Racing",
    emoji: "🏎️",
    desc: "Turbo-charged racing bot with brushless motors.",
  },
  {
    id: 7,
    name: "SpeedDroid X1",
    variant: "",
    price: "₹1,10,000",
    category: "Racing",
    emoji: "⚡",
    desc: "Pro-level racer with carbon fiber body.",
  },
  {
    id: 8,
    name: "SkyGuard Patrol Bot",
    variant: "",
    price: "₹2,20,000",
    category: "Surveillance",
    emoji: "🛡️",
    desc: "24/7 patrol robot with HD camera.",
  },
  {
    id: 9,
    name: "CargoMover Bot",
    variant: "",
    price: "₹3,50,000",
    category: "Industrial",
    emoji: "📦",
    desc: "Heavy-duty warehouse robot.",
  },
  {
    id: 10,
    name: "RoboKit Junior",
    variant: "DIY",
    price: "₹8,500",
    category: "Educational",
    emoji: "🎒",
    desc: "Fun DIY kit for kids aged 8+.",
  },
];

const categories = [
  "All",
  "Combat",
  "Racing",
  "Surveillance",
  "Industrial",
  "Educational",
];

const Catalog = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? robots
      : robots.filter((r) => r.category === activeCategory);

  return (
    <div className="chat-layout">
      <Sidebar />
      <main className="chat-main">
        <div className="catalog-header">
          <h1 className="panel-title">Robot Catalog</h1>
          <p className="panel-subtitle">{robots.length} robots available</p>
        </div>

        <div className="catalog-filters">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${activeCategory === cat ? "active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="catalog-grid">
          {filtered.map((robot) => (
            <ProductCard key={robot.id} robot={robot} />
          ))}
        </div>
      </main>
    </div>
  );
};

export default Catalog;
