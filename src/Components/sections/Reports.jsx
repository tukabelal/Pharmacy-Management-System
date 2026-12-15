import React from "react";

function Reports({ reportsForMainSearch, showPopup2, togglePopup2, getReportData, reportData, togglePopup3, showPopup3, setShowPopup3, invoicesDataIn, showPopup4, setShowPopup4, invoicesDataOut }) {
  return (
    <div className="company-page">
      <h2>Reports</h2>
      <div className="company-table">
        <div className="table-item header">
          <p>ID</p>
          <p>Total</p>
          <p>Date</p>
        </div>
        {reportsForMainSearch.length > 0 ? (
          reportsForMainSearch.map((item) => (
            <div key={item.id} className="table-item">
              <p
                onClick={() => {
                  togglePopup2();
                  getReportData(item.id);
                }}
                className="button-table"
              >
                {item.id}
              </p>
              <p>{item.total}</p>
              <p>{item.date_created}</p>
            </div>
          ))
        ) : (
          <p>No supplier data available.</p>
        )}
        {showPopup2 && (
          <div className="company-page">
            <div className="companyy-table">
              <div className="table-item header">
                <p>Id</p>
                <p>Type</p>
                <p>Employee</p>
                <p>Supplier/Customer</p>
                <p>Date</p>
                <p>Total</p>
                <button className="xInvOut" onClick={togglePopup2}>
                  X
                </button>
                <br />
              </div>
              {reportData.length > 0 ? (
                reportData.map((item) => (
                  <div
                    key={`${item.type}-${item.invId}`}
                    className="table-item"
                  >
                    <p
                      onClick={() => {
                        togglePopup3(item.invId, item.type);
                      }}
                      className="button-table"
                    >
                      {item.invId}
                    </p>
                    <p>{item.type}</p>
                    <p>{item.emp_name_inv}</p>
                    <p>{item.supp_name_or_customer}</p>
                    <p>{item.date_created}</p>
                    <p>{item.total_inv}</p>
                    <p></p>
                  </div>
                ))
              ) : (
                <p>No data available.</p>
              )}
            </div>
          </div>
        )}
        {showPopup3 && (
          <div className="company-page">
            <div className="companyy-table">
              <div className="table-item header">
                <p>Item ID </p>
                <p>Item Name</p>
                <p>Item Count</p>
                <p>Item Buy Price</p>
                <p>Item Total</p>
                <button
                  className="xInvIn"
                  onClick={() => setShowPopup3(false)}
                >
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
                  </div>
                ))
              ) : (
                <p>No item data available.</p>
              )}
            </div>
          </div>
        )}
        {showPopup4 && (
          <div className="company-page">
            <div className="companyy-table">
              <div className="table-item header">
                <p>Item ID </p>
                <p>Item Name</p>
                <p>Item Count</p>
                <p>Item Sale Price</p>
                <p>Item Total</p>
                <button
                  className="xInvIn"
                  onClick={() => setShowPopup4(false)}
                >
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
    </div>
  );
}

export default Reports;
