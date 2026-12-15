import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";

function InvoicesIn({ invoicesInForMainSearch, showPopup2, togglePopup2, getInvoiceIn, invoicesDataIn, deleter, setActiveSection }) {
  return (
    <div className="company-page">
      <h2>Invoices In</h2>
      <div className="company-table">
        <div className="table-item header">
          <p></p>
          <p>ID</p>
          <p>Employee Name</p>
          <p>Supplier Name</p>
          <p>Date</p>
          <p>total</p>
        </div>
        {invoicesInForMainSearch.length > 0 ? (
          invoicesInForMainSearch.map((item) => (
            <div key={item.id} className="table-item">
              <input
                type="checkbox"
                id={item.id}
                className="idInvoiceInCheck"
              />
              <p
                onClick={() => {
                  togglePopup2();
                  getInvoiceIn(item.id);
                }}
                className="button-table"
              >
                {item.id}
              </p>
              <p>{item.emp_name}</p>
              <p>{item.supp_name}</p>
              <p>{item.dateCreated}</p>
              <p>{item.total}</p>
              {showPopup2 && (
                <div className="company-page">
                  <div className="companyy-table">
                    <div className="table-item header">
                      <p>Item ID </p>
                      <p>Item Name</p>
                      <p>Item Count</p>
                      <p>Item Buy Price</p>
                      <p>Item Total</p>
                      <button className="xInvIn" onClick={togglePopup2}>
                        X
                      </button>
                      <br />
                    </div>
                    {invoicesDataIn.length > 0 ? (
                      invoicesDataIn.map((item) => (
                        <div key={item.id} className="table-item">
                          <p>{item.itemId}</p>
                          <p>{item.item_name}</p>
                          <p>{item.itemCount}</p>
                          <p>{item.buyPrice}</p>
                          <p>{item.total_price}</p>
                          <p></p>
                        </div>
                      ))
                    ) : (
                      <p>No item data available.</p>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))
        ) : (
          <p>No supplier data available.</p>
        )}
      </div>
      <div>
        <button
          className="add2"
          onClick={() => setActiveSection("createInvoiceIn")}
        >
          <FontAwesomeIcon
            icon={faPlus}
            style={{ color: "#ffffff" }}
            size="2xl"
          />
        </button>
        <br />
        <button className="delete" onClick={() => deleter("invoiceIn")}>
          <FontAwesomeIcon
            icon={faTrash}
            style={{ color: "#ffffff" }}
            size="xl"
          />
        </button>
      </div>
    </div>
  );
}

export default InvoicesIn;
