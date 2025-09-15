import React from "react";
import "./sidebar.css";

const Sidebar = ({ setActiveSection }) => {
  return (
    <div className="sidebar">
      <h2 className="pharmacy">Pharmacy</h2>
      <button
        className="items"
        onClick={() => {
          setActiveSection("items");
        }}
      >
        Items
      </button>
      <br />
      <button
        className="inventory"
        onClick={() => setActiveSection("inventory")}
      >
        Inventory
      </button>
      <br />
      <button
        className="companies"
        onClick={() => setActiveSection("companies")}
      >
        Companies
      </button>
      <br />
      <button
        className="customers"
        onClick={() => setActiveSection("customers")}
      >
        Customers
      </button>
      <br />
      <button
        className="suppliers"
        onClick={() => setActiveSection("suppliers")}
      >
        Suppliers
      </button>
      <br />

      <button
        className="invoiceIn"
        onClick={() => setActiveSection("InvoiceIn")}
      >
        Invoices In
      </button>
      <br />
      <button
        className="invoiceOut"
        onClick={() => setActiveSection("InvoiceOut")}
      >
        Invoices Out
      </button>
      <br />
      <button className="reports" onClick={() => setActiveSection("Reports")}>
        Reports
      </button>
    </div>
  );
};

export default Sidebar;
