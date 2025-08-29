import React, { useState } from "react";
import "./App.css";

const adicionarAoCarrinho = (nomeProduto: string) => {
  setMensagem(`Produto ${nomeProduto} adicionado ao carrinho`);
  setTimeout(() => setMensagem(""), 3000);
};

const products = [
  {
    id: 1,
    name: "Produto 1",
    price: 50.0,
    image:
      "https://cdn.awsli.com.br/600x450/1545/1545522/produto/265475803/r7--18-150-q95oyyg8ny.jpg",
    description: "Descrição breve do Produto 1. Ótima qualidade e durabilidade.",
    rating: 4.5,
    reviews: 120,
  },
  {
    id: 2,
    name: "Produto 2",
    price: 70.0,
    image:
      "https://cdn.awsli.com.br/2500x2500/1854/1854248/produto/310847027/93fd1f850a103975221b181930fc86c3-7nxcujncdu.jpg",
    description: "Produto 2 é ideal para o dia a dia. Aproveite o melhor preço!",
    rating: 4.0,
    reviews: 85,
  },
  {
    id: 3,
    name: "Produto 3",
    price: 90.0,
    image:
      "https://images.tcdn.com.br/img/img_prod/1016614/bola_de_vinil_infantil_personagens_mickey_zippy_toys_41405_1_02f5d1534c87d60ad574a062f9bdcb33.jpg",
    description: "Produto 3: diversão garantida para toda família.",
    rating: 5.0,
    reviews: 200,
  },
];

function renderStars(rating: number) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <span key={i} style={{ color: i <= Math.round(rating) ? "#FFA41C" : "#ccc" }}>
        ★
      </span>
    );
  }
  return stars;
}

export default function App() {
  const [addedId, setAddedId] = useState<number | null>(null);

  function handleAddCart(id: number) {
    setAddedId(id);
    setTimeout(() => setAddedId(null), 1200);
  }

  return (
    <div className="product-list">
      {products.map((product) => (
        <div className="product-card" key={product.id}>
          <img src={product.image} alt={product.name} />
          <h3 className="product-name">{product.name}</h3>
          <div className="product-rating">
            {renderStars(product.rating)}
            <span className="reviews">({product.reviews})</span>
          </div>
          <p className="product-description">{product.description}</p>
          <div className="product-price">
            <span>R$ </span>
            <span style={{ fontWeight: "bold", fontSize: 22, color: "#B12704" }}>
              {product.price.toFixed(2)}
            </span>
          </div>
          <button className="buy-btn">Comprar agora</button>
          <button
            className={`cart-btn${addedId === product.id ? " cart-btn-added" : ""}`}
            onClick={() => handleAddCart(product.id)}
            disabled={addedId === product.id}
          >
            {addedId === product.id ? "Adicionado!" : "Adicionar ao carrinho"}
          </button>
        </div>
      ))}
    </div>
  );
}