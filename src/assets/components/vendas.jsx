import './vendas.css'
import { useState } from "react";

import hmb1 from '../img/hmb1.png'
import hmb2 from '../img/hmb2.png'
import hmb3 from '../img/hmb3.png'
import logo from '../img/logo.png'

function Vendas({ onLogout }) {
  // Agora usando um array de objetos para definir os detalhes de cada lanche
  const products = [
    { id: 1, img: hmb1, title: 'Hambúrguer Clássico', desc: 'Pão brioche, suculento hambúrguer de 180g, queijo cheddar derretido, alface fresca e tomate.', price: 'R$ 25,00' },
    { id: 2, img: hmb2, title: 'Bacon Burger', desc: 'Pão australiano, hambúrguer de 180g, queijo cheddar, tiras de bacon crocante e molho barbecue especial.', price: 'R$ 30,00' },
    { id: 3, img: hmb3, title: 'Mega Burger', desc: 'Pão brioche, duplo hambúrguer de 180g, duplo cheddar, bacon extra e cebola caramelizada.', price: 'R$ 38,00' }
  ];


  const [index, setIndex] = useState(0);
  const [cart, setCart] = useState([]); // Criado o estado do carrinho

  function nextSlide() {
    setIndex((index + 1) % products.length);
  }
  function prevSlide() {
    setIndex((index - 1 + products.length) % products.length);
  }

  // Função que aciona o botão e joga o produto para o carrinho
  function addToCart() {
    setCart([...cart, products[index]]);
    alert(`${products[index].title} foi adicionado ao carrinho!`);
  }

  return (
    <div>
      <nav className="navbar">
        <img src={logo} className="logo" alt="logo" />

        <ul className="menu">
          <li><a href="#">Carrinho ({cart.length})</a></li>
          <li><a href="#">Cadastro</a></li>
          <li><a href="#" onClick={(e) => { e.preventDefault(); onLogout && onLogout(); }}>Sair</a></li>
        </ul>
      </nav>

      <div className='carrossel'>
        <div className="carousel-content">
          <button className="prev" onClick={prevSlide}>&#10094;</button>

          <div className="slide-container" key={index}>
            <img src={products[index].img} className="slide-image" alt={products[index].title} />

            <div className="slide-info">
              <h2>{products[index].title}</h2>
              <p>{products[index].desc}</p>
              <span className="price">{products[index].price}</span>

              {/* O botão de adicionar no carrinho chama a função addToCart() no clique */}
              <button type="button" onClick={addToCart} className="btn">Adicionar ao carrinho</button>
            </div>
          </div>

          <button className="next" onClick={nextSlide}>&#10095;</button>
        </div>
      </div>
    </div>
  )
};

export default Vendas;