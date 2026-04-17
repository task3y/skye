import React from "react";
import Sidebar from "../components/Sidebar";

const Orders = () => {
  return (
    <div className="chat-layout">
      <Sidebar />
      <main className="chat-main">
        <div className="catalog-header">
          <h1 className="panel-title">Orders & Inquiries</h1>
          <p className="panel-subtitle">0 total orders</p>
        </div>

        <div className="orders-empty">
          <span className="material-symbols-rounded empty-icon">inbox</span>
          <h3>No orders yet</h3>
          <p>Orders placed through Business Chat will appear here.</p>
        </div>
      </main>
    </div>
  );
};

export default Orders;
