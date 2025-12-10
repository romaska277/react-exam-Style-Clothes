import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";
import OrdersContext from "../context/OrdersContext";

const Cart = () => {
  const { cartItems, increaseQty, decreaseQty, removeFromCart, setCartItems } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const { addOrder } = useContext(OrdersContext); 
  const [paid, setPaid] = useState(false);

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handlePay = () => {
    if (!user) {
      alert("Только зарегистрированные пользователи могут оплачивать!");
      return;
    }

    addOrder(user.email, cartItems, totalPrice);

    setPaid(true);

    setCartItems([]);
  };

  return (
    <div className="cart-page">
      <div className="cart-wrapper">
        {cartItems.length === 0 && (
          <h2 className="empty-title">Корзина пуста...</h2>
        )}

        {cartItems.length > 0 && (
          <div className="cart-card">
            {cartItems.map(item => (
              <div key={`${item.id}-${item.size}`} className="cart-item">
                <img src={item.image} className="cart-img" alt={item.name}/>

                <div className="cart-info">
                  <h3 className="cart-item-name">{item.name}</h3>
                  <p className="cart-size">Размер: <b>{item.size}</b></p>
                  <p className="cart-price">Цена: {item.price} $</p>

                  <div className="qty-row">
                    <button className="qty-btn" onClick={() => decreaseQty(item.id, item.size)}>–</button>
                    <span className="qty-value">{item.quantity}</span>
                    <button className="qty-btn" onClick={() => increaseQty(item.id, item.size)}>+</button>
                  </div>

                  <p className="item-total">
                    {item.quantity} × {item.price} $ = <b>{item.price * item.quantity} $</b>
                  </p>

                  <button className="delete-btn" onClick={() => removeFromCart(item.id, item.size)}>Удалить</button>
                </div>
              </div>
            ))}

            <div className="order-summary">
              <h3>Общий заказ</h3>
              <p>Сумма: <b>{totalPrice} $</b></p>
              <h2 className="total">Итого: {totalPrice} $</h2>

              {paid ? (
                <h2 style={{ color: "green" }}>Ваш заказ оплачен</h2>
              ) : (
                <button className="pay-btn" onClick={handlePay}>Оплатить</button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;