import { useMemo, useState } from "react";
import "./home.css";
import products from "../data/product";

import {
    FiSun,
    FiShoppingCart,
    FiUser,
    FiSearch,
} from "react-icons/fi";

const categories = ["all", "Mouse", "Laptop", "Headphones"];
const locations = [
    "all",
    "Istanbul, Turkey",
    "China, Beijing",
    "Canada, Toronto",
    "Italy, Rome",
];

export default function Home() {
    const [query, setQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [selectedLocation, setSelectedLocation] = useState("all");
    const [priceRange, setPriceRange] = useState({
        min: 0,
        max: Number.MAX_SAFE_INTEGER,
    });

    const filteredItems = useMemo(() => {
        const searchTerm = query.trim().toLowerCase();

        return products.filter((item) => {
            const matchesSearch =
                !searchTerm || item.title.toLowerCase().includes(searchTerm);
            const matchesCategory =
                selectedCategory === "all" || item.name === selectedCategory;
            const matchesLocation =
                selectedLocation === "all" || item.location === selectedLocation;
            const matchesPrice =
                item.price >= priceRange.min && item.price <= priceRange.max;

            return (
                matchesSearch &&
                matchesCategory &&
                matchesLocation &&
                matchesPrice
            );
        });
    }, [query, selectedCategory, selectedLocation, priceRange]);

    function filterItemsByCategory(category) {
        setSelectedCategory(category);
    }

    function filterItemsByLocation(location) {
        setSelectedLocation(location);
    }

    function filterItemsByPrice(min, max) {
        setPriceRange({ min, max });
    }

    return (
        <div className="home">
            <div className="navbar">
                <div className="nav-left">
                    <div className="logo">🛍️</div>
                    <span>Home</span>
                    <span>Products</span>
                </div>

                <div className="nav-right">
                    <FiSun />
                    <FiShoppingCart />
                    <FiUser />
                </div>
            </div>

            <div className="content">
                <div className="sidebar">
                    {categories.map((cat) => (
                        <div
                            className="category"
                            key={cat}
                            onClick={() => filterItemsByCategory(cat)}
                        >
                            {cat}
                        </div>
                    ))}
                </div>

                <div className="main">
                    <div className="top-bar">
                        <ul>
                            <li>
                                <button onClick={() => filterItemsByCategory("all")}>All</button>
                            </li>
                            <li>
                                <button onClick={() => filterItemsByCategory("Mouse")}>Mouse</button>
                            </li>
                            <li>
                                <button onClick={() => filterItemsByCategory("Laptop")}>Laptop</button>
                            </li>
                            <li>
                                <button onClick={() => filterItemsByCategory("Headphones")}>Headphones</button>
                            </li>
                            <li>
                                <button onClick={() => filterItemsByPrice(10, 25)}>
                                    $10 - $25
                                </button>
                            </li>
                            <li>
                                <button onClick={() => filterItemsByPrice(26, 55)}>
                                    $26 - $55
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() =>
                                        setPriceRange({
                                            min: 0,
                                            max: Number.MAX_SAFE_INTEGER,
                                        })
                                    }
                                >
                                    All prices
                                </button>
                            </li>
                        </ul>

                        <div className="search-box">
                            <FiSearch />
                            <input
                                type="text"
                                placeholder="Search products"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                            />
                        </div>

                        <ul>
                            {locations.map((loc) => (
                                <li key={loc}>
                                    <button onClick={() => filterItemsByLocation(loc)}>
                                        {loc === "all" ? "All locations" : loc}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="products">
                        {filteredItems.map((item) => (
                            <div className="card" key={item.id}>
                                <img src={item.image} alt={item.title} />

                                <div className="card-body">
                                    <h3>{item.title}</h3>

                                    <p>
                                        <b>Price:</b> €{item.price}
                                    </p>
                                </div>

                                <div className="buttons">
                                    <button className="detail">MORE DETAIL</button>
                                    <button className="cart">ADD TO CART</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}