import { createContext, useState } from "react";

const OrdersContext = createContext(); 

const OrdersProvider = ({ children }) => {
  const [orders, setOrders] = useState([]);

  const addOrder = (userEmail, items, total) => {
    setOrders(prev => [
      ...prev,
      {
        id: Date.now(),
        userEmail,
        items,
        total,
        date: new Date().toLocaleString(),
      }
    ]);
  };

  const deleteOrder = (id) => {
    setOrders(prev => prev.filter(order => order.id !== id));
  };

  const deleteItemFromOrder = (orderId, itemId, itemSize) => {
    setOrders(prev =>
      prev.map(order => {
        if (order.id === orderId) {
          const newItems = order.items.filter(
            item => !(item.id === itemId && item.size === itemSize)
          );
          const newTotal = newItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
          return { ...order, items: newItems, total: newTotal };
        }
        return order;
      })
    );
  };

  return (
    <OrdersContext.Provider value={{ orders, addOrder, deleteOrder, deleteItemFromOrder }}>
      {children}
    </OrdersContext.Provider>
  );
};

export default OrdersContext;
export { OrdersProvider };