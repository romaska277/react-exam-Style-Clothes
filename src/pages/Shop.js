import React, { useContext, useState } from "react";
import ProductCard from "../components/ProductCard";
import { CartContext } from "../context/CartContext";
import { useTranslation } from "react-i18next";

import banner from "../assets/images/banner.jpg";
import tshirt from "../assets/images/tshirt.jpg";
import jeans from "../assets/images/jeans.jpg";
import jacket from "../assets/images/jacket.jpg";
import sweater from "../assets/images/sweater.jpg";
import coat from "../assets/images/coat.jpg";
import shorts from "../assets/images/shorts.jpg";
import dress from "../assets/images/dress.jpg";
import sneakers from "../assets/images/sneakers.jpg";
import boots from "../assets/images/boots.jpg";
import shirt from "../assets/images/shirt.jpg";
import cap from "../assets/images/cap.jpg";
import bag from "../assets/images/bag.jpg";
import glasses from "../assets/images/glasses.jpg";
import scarf from "../assets/images/scarf.jpg";

const products = [
  { id: 1, name: "T-shirt", price: 25, image: tshirt, description: "удобная майка для всех", category: "men" },
  { id: 2, name: "Jeans", price: 47, image: jeans, description: "синие джинсы", category: "men" },
  { id: 3, name: "Jacket", price: 53, image: jacket, description: "куртка для женщин", category: "women" },
  { id: 4, name: "Sweater", price: 28, image: sweater, description: "коричневый свитер", category: "men" },
  { id: 5, name: "Coat", price: 85, image: coat, description: "женское пальто", category: "women" },
  { id: 6, name: "Shorts", price: 25, image: shorts, description: "спортивные шорты для мужчин", category: "men" },
  { id: 7, name: "Dress", price: 47, image: dress, description: "платье для женщин", category: "women" },
  { id: 8, name: "Sneakers", price: 36, image: sneakers, description: "крутые кроссовки", category: "men" },
  { id: 9, name: "Boots", price: 75, image: boots, description: "кожаные ботинки для женщин", category: "women" },
  { id: 10, name: "Shirt", price: 42, image: shirt, description: "рубашка в клетку для мужчин", category: "men" },
  { id: 11, name: "Cap", price: 20, image: cap, description: "чёрная кепка", category: "men" },
  { id: 12, name: "Bag", price: 45, image: bag, description: "сумка для женщин", category: "women" },
  { id: 13, name: "Glasses", price: 15, image: glasses, description: "очки", category: "women" },
  { id: 14, name: "Scarf", price: 18, image: scarf, description: "шарф для женщин", category: "women" },
];

const Shop = () => {
  const { addToCart } = useContext(CartContext);
  const { t } = useTranslation();

  const [filter, setFilter] = useState("all");

  const toggleFilter = () => {
    setFilter((prev) => (prev === "all" ? "men" : prev === "men" ? "women" : "all"));
  };

  const getButtonText = () => {
    if (filter === "all") return t("all", { defaultValue: "Все" });
    if (filter === "men") return t("men", { defaultValue: "Мужчины" });
    return t("women", { defaultValue: "Женщины" });
  };

  const filteredProducts = filter === "all" ? products : products.filter(p => p.category === filter);

  return (
    <>
      <div className="shop-banner">
        <img src={banner} alt="Shop Banner" />
      </div>

      <div className="shop-intro">
        <h2 className="shop-intro-title">{t("shop_title")}</h2>

        <div className="shop-intro-content">
          <p className="shop-intro-text">
            Lorem Ipsum is simply dummy text of the printing and typesetting 
            industry. Lorem Ipsum has been the industry's standard dummy 
            text ever since the 1500s
          </p>

          <div className="filter-section">
            <button type="button" onClick={toggleFilter}>
              {getButtonText()}
            </button>
          </div>
        </div>
      </div>

      <div className="product-grid">
        {filteredProducts.map(product => (
          <ProductCard
            key={product.id}
            id={product.id}
            name={t(product.name)}
            price={product.price}
            image={product.image}
            description={product.description}
            onAddToCart={addToCart}/>
        ))}
      </div>
    </>
  );
};

export default Shop;