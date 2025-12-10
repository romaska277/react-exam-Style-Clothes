import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useTranslation } from "react-i18next";
import OrdersContext from "../context/OrdersContext";

const History = () => {
  const { user } = useContext(AuthContext);
  const { orders, deleteItemFromOrder } = useContext(OrdersContext);
  const { t } = useTranslation();

  if (!user?.isAdmin) {
    return <h2>{t("Access Denied")}</h2>;
  }

  return (
    <div className="history-page">
      <h2>{t("Purchase History")}</h2>

      {orders.length === 0 ? (
        <p>{t("Fill Fields")}</p>
      ) : (
        orders.map((order) => (
          <div key={order.id} className="order-card">
            <h3>{t("Пользователь")}: {order.userEmail}</h3>
            <p>{t("Общая сумма")}: {order.total} $</p>

            <div className="order-items">
              {order.items.map((item) => (
                <div key={`${item.id}-${item.size}`} className="order-item">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="order-item-img"/>
                  <div className="order-item-info">
                    <p>{t("купить")}: {item.name}</p>
                    <p>Размер: {item.size}</p>
                    <p>{t("Цена").replace("{{price}}", item.price)}</p>
                    <p>Количество: {item.quantity}</p>
                    <p>Итого: {item.price * item.quantity} $</p>

                    <button
                      className="delete-order-btn"
                      onClick={() => deleteItemFromOrder(order.id, item.id, item.size)}>
                      {t("Удалить")}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default History;