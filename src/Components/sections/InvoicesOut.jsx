import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";

function InvoicesOut({ InvoicesOutForMainSearch, showPopup2, togglePopup2, getInvoiceOut, invoicesDataOut, deleter, setActiveSection }) {
  return (
    <div className="company-page">
      <h2>Invoices Out</h2>
      <div className="company-table">
        <div className="table-item header">
          <p></p>
          <p>ID</p>
          <p>Customer Name</p>
          <p>Employee Name</p>
          <p>Date</p>
          <p>Price</p>
          <p>Discount</p>
          <p>Total</p>
        </div>
        {InvoicesOutForMainSearch.length > 0 ? (
          InvoicesOutForMainSearch.map((item) => (
            <div key={item.id} className="table-item">
              <input
                type="checkbox"
                id={item.id}
                className="idInvoiceOutCheck"
              />
              <p
                onClick={() => {
                  togglePopup2();
                  getInvoiceOut(item.id);
                }}
                className="button-table"
              >
                {item.id}
              </p>
              <p>{item.customer_name}</p>
              <p>{item.emp_name}</p>
              <p>{item.dateCreated}</p>
              <p>{item.price}</p>
              <p>{item.discount}</p>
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
                      <button className="xInvOut" onClick={togglePopup2}>
                        X
                      </button>
                      <br />
                    </div>
                    {invoicesDataOut.length > 0 ? (
                      invoicesDataOut.map((item) => (
                        <div key={item.id} className="table-item">
                          <p>{item.itemId}</p>
                          <p>{item.item_name}</p>
                          <p>{item.itemCount}</p>
                          <p>{item.salePrice}</p>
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
          onClick={() => setActiveSection("createInvoiceOut")}
        >
          <FontAwesomeIcon
            icon={faPlus}
            style={{ color: "#ffffff" }}
            size="2xl"
          />
        </button>
        <br />
        <button className="delete" onClick={() => deleter("invoiceOut")}>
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

export default InvoicesOut;
