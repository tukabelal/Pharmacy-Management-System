import React from "react";

function CreateInvoiceIn({ newInvInId, supplierForSearch, selectSupplier, handleSupplierSelect, itemForSearch, selectItemInvIn, handleItemSelect, setItemPriceForInvIn, addToInvIn, itemForCreateInvIn, delItemFromInIn, totalAmount, createInvIn }) {
  return (
    <div className="invoice-container-new">
      <h2>Create Invoice In</h2>
      <h3 id="newInvInId">{newInvInId}</h3>

      <div className="invoice-wrapper-new">
        <section className="customer-section-new">
          <h4>Supplier Selection</h4>

          <div className="data-table-new">
            <div className="data-header-new">
              <p>ID</p>
              <p>Supplier</p>
            </div>
            {supplierForSearch.length > 0 ? (
              supplierForSearch.map((item) => (
                <div key={item.id} className="data-row-new">
                  <p
                    onClick={() => selectSupplier(item.id, item.name)}
                    className="clickable-text-new"
                  >
                    {item.id}
                  </p>
                  <p>{item.name}</p>
                </div>
              ))
            ) : (
              <p>No supplier data available.</p>
            )}
          </div>

          <div className="customer-inputs-new">
            <input
              className="searchCustomer-new"
              id="searchSupplier"
              placeholder="Search Supplier By Name"
              onChange={handleSupplierSelect}
            />

            <label className="label-new">Supplier ID</label>
            <input
              type="text"
              id="selectedSupplierId"
              className="input-box-new readonly-field-new"
              readOnly
            />

            <label className="label-new">Supplier Name</label>
            <input
              type="text"
              id="selectedSupplierName"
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
                    onClick={() => selectItemInvIn(item.id, item.name)}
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
              id="selectedItemIdInv"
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
            onChange={setItemPriceForInvIn}
            min="1"
          />

          <label className="label-new">Total</label>
          <input
            type="text"
            id="selectedItemTotal"
            className="input-box-new readonly-field-new"
            readOnly
          />

          <button className="action-btn-new" onClick={addToInvIn}>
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

          {itemForCreateInvIn.length > 0 ? (
            itemForCreateInvIn.map((item) => (
              <div key={item.id} className="invoice-row-new">
                <p
                  className="clickable-text-new"
                  onClick={() => delItemFromInIn(item.id)}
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
      <button className="action-btn-new" onClick={createInvIn}>
        Create Invoice
      </button>
    </div>
  );
}

export default CreateInvoiceIn;
