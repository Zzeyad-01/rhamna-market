
import { useState } from "react";
import { products } from "./data/products";
import Header from "./components/Header";
import Footer from "./components/Footer";
import "./styles/App.css";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [favorites, setFavorites] = useState([]);

  const categories = [
    "Tous",
    ...new Set(products.map((product) => product.category)),
  ];

  const visibleProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "Tous" ||
      product.category === selectedCategory;

    const matchesAvailable =
      !onlyAvailable || product.stock > 0;

    const matchesFavorites =
      !onlyFavorites || favorites.includes(product.id);

    return (
      matchesSearch &&
      matchesCategory &&
      matchesAvailable &&
      matchesFavorites
    );
  });

  return (
    <div className="catalog-layout">
      <Header
        totalProducts={products.length}
        visibleCount={visibleProducts.length}
        favoritesCount={favorites.length}
      />

      <main>
        {/* Les composants de l'équipe seront ajoutés ici */}
      </main>

      <Footer totalCount={products.length} />
    </div>
  );
}

export default App;
