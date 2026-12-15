import React from "react";

function CreateInvoiceOut({ newInvOutId, customerForSearch, selectCustomer, handleCustomerSelect, itemForSearch, selectItem, handleItemSelect, setItemPriceForInvOut, addToInv, itemForCreateInvOut, delItemFromIn, totalAmount, createInvOut }) {
  return (
    <div className="invoice-container-new">
      <h2>Create Invoice Out</h2>
      <h3 id="newInvOutId">{newInvOutId}</h3>

      <div className="invoice-wrapper-new">
        <section className="customer-section-new">
          <h4>Customer Selection</h4>
          <div className="data-table-new">
            <div className="data-header-new">
              <p>ID</p>
              <p>Customer</p>
            </div>
            {customerForSearch.length > 0 ? (
              customerForSearch.map((item) => (
                <div key={item.id} className="data-row-new">
                  <p
                    onClick={() => selectCustomer(item.id, item.name)}
                    className="clickable-text-new"
                  >
                    {item.id}
                  </p>
                  <p>{item.name}</p>
                </div>
              ))
            ) : (
              <p>No customer data available.</p>
            )}
          </div>
          <div className="customer-inputs-new">
            <input
              className="searchCustomer-new"
              id="searchCustomer"
              placeholder="Search Customer By Name"
              onChange={handleCustomerSelect}
            />
            <label className="label-new">Customer ID</label>
            <input
              type="text"
              id="selectedCustomerId"
              className="input-box-new readonly-field-new"
              readOnly
            />
            <label className="label-new">Customer Name</label>
            <input
              type="text"
              id="selectedCustomerName"
              className="input-box-new readonly-field-new"
              readOnly
            />
          </div>
        </section>

        <section className="item-section-new">
          <h4>Item Selection</h4>

          <div className="data-table-new">
            <div className="data-header-new">
              <p>ID</p>
              <p>Item</p>
            </div>
            {itemForSearch.length > 0 ? (
              itemForSearch.map((item) => (
                <div key={item.id} className="data-row-new">
                  <p
                    onClick={() => selectItem(item.id, item.name)}
                    className="clickable-text-new"
                  >
                    {item.id}
                  </p>
                  <p>{item.name}</p>
                </div>
              ))
            ) : (
              <p>No item data available.</p>
            )}
          </div>
          <div className="item-inputs-new">
            <input
              className="searchItem-new"
              id="searchItem"
              placeholder="Search Item By Name"
              onChange={handleItemSelect}
            />
            <label className="label-new">Item ID</label>
            <input
              type="text"
              id="selectedItemId"
              className="input-box-new readonly-field-new"
              readOnly
            />

            <label className="label-new">Item Name</label>
            <input
              type="text"
              id="selectedItemName"
              className="input-box-new readonly-field-new"
              readOnly
            />

            <label className="label-new">Item Price</label>
            <input
              type="text"
              id="selectedItemPrice"
              className="input-box-new readonly-field-new"
              readOnly
            />
          </div>
          <label className="label-new">Item Count</label>
          <input
            type="number"
            id="selectedItemCount"
            className="input-box-new"
            onChange={setItemPriceForInvOut}
            min="1"
          />

          <label className="label-new">Total</label>
          <input
            type="text"
            id="selectedItemTotal"
            className="input-box-new readonly-field-new"
            readOnly
          />
          <button className="action-btn-new" onClick={addToInv}>
            Add Item
          </button>
        </section>
      </div>

      <section className="invoice-section-new">
        <h4>Invoice Summary</h4>

        <div className="invoice-table-new">
          <div className="invoice-header-new">
            <p>ID</p>
            <p>Item</p>
            <p>Price</p>
            <p>Count</p>
            <p>Total</p>
          </div>

          {itemForCreateInvOut.length > 0 ? (
            itemForCreateInvOut.map((item) => (
              <div key={item.id} className="invoice-row-new">
                <p
                  className="clickable-text-new"
                  onClick={() => delItemFromIn(item.id)}
                >
                  {item.id}
                </p>
                <p>{item.name}</p>
                <p>{item.price}</p>
                <p>{item.count}</p>
                <p>{item.total}</p>
              </div>
            ))
          ) : (
            <p>No item data available.</p>
          )}
        </div>
      </section>

      <div className="invoice-details-new"></div>

      <p className="total-display-new">Total Amount: {totalAmount}</p>
      <button className="action-btn-new" onClick={createInvOut}>
        Create Invoice
      </button>
    </div>
  );
}

export default CreateInvoiceOut;
