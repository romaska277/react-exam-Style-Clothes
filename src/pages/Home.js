import React, { useContext } from "react";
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
import dresss from "../assets/images/dress1.jpg";
import jackett from "../assets/images/leather-jacket.jpg";

const products = [
  { id: 1, name: "T-shirt", price: 25, image: tshirt, description: "удобная майка для всех" },
  { id: 2, name: "Jeans", price: 47, image: jeans, description: "синие джинсы" },
  { id: 3, name: "Jacket", price: 53, image: jacket, description: "куртка для женщин" },
  { id: 4, name: "Sweater", price: 28, image: sweater, description: "коричневый свитер" },
  { id: 5, name: "Coat", price: 85, image: coat, description: "женское пальто" },
  { id: 6, name: "Shorts", price: 25, image: shorts, description: "спортивные шорты для мужчин" },
  { id: 7, name: "Dress", price: 47, image: dress, description: "платье для женщин" }
];

const Home = () => {
  const { addToCart } = useContext(CartContext);
  const { t } = useTranslation();

  return (
    <>
      <div className="home-banner">
        <img src={banner} alt="Banner" />
      </div>

      <div className="products">
        <h2>{t("Popular Products")}</h2>

        <div className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={t(product.name)}
              price={product.price}
              image={product.image}
              description={product.description}
              onAddToCart={addToCart} />
          ))}
        </div>
      </div> 

    <div className="info-section">
      <img src={dresss} alt="left foto" className="info-image left"/>

      <div className="home-description">
        Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.Why do we use it?It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like). Where does it come from? Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes from a line in section 1.10.32. The standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those interested. Sections 1.10.32 and 1.10.33 from "de Finibus Bonorum et Malorum" by Cicero are also reproduced in their exact original form, accompanied by English versions from the 1914 translation by H. Rackham. Where can I get some?There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected. Finibus Bonorum et Malorum" by Cicero are also reproduced in their exact original form, accompanied by English versions from the 1914 translation by H. Rackham. Where can I get some?There are many variations of passages of Lorem Ipsum available, but the have
      </div>

      <img src={jackett} alt="right foto" className="info-image right" />
    </div>
    </>
  );
};

export default Home;