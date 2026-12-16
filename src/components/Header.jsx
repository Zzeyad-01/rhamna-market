function Header({ totalProducts, visibleCount, favoritesCount }) {
  return (
    <header className="header">
      <h1>RHAMNA MARKET</h1>
      <p>Découvrez les produits de notre région</p>

      <div>
        <span>
          {visibleCount} / {totalProducts} produits
        </span>

        <span>
          ❤️ {favoritesCount} favoris
        </span>
      </div>
    </header>
  );
}

export default Header;