import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSearch,
  faCalendarDays,
  faUser,
  faPlus,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
import "./home.css";
import Sidebar from "./Sidebar";

function Home() {
  const navigate = useNavigate();
  const [store, setStore] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [item, setItem] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [customer, setCustomers] = useState([]);
  const [customerForSearch, setCustomersForSearch] = useState([]);
  const [supplierForSearch, setSupplierForSearch] = useState([]);
  const [itemForSearch, setItemForSearch] = useState([]);
  const [itemForCreateInvOut, setItemForCreateInvOut] = useState([]);
  const [itemForCreateInvIn, setItemForCreateInvIn] = useState([]);
  const [activeSection, setActiveSection] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [showPopup2, setShowPopup2] = useState(false);
  const [showPopup3, setShowPopup3] = useState(false);
  const [showPopup4, setShowPopup4] = useState(false);
  const [invoicesIn, setInvoicesIn] = useState([]);
  const [invoicesOut, setInvoicesOut] = useState([]);
  const [invoicesDataIn, setInvoicesDataIn] = useState([]);
  const [invoicesDataOut, setInvoicesDataOut] = useState([]);
  const [newInvOutId, setNewInvOutId] = useState();
  const [newInvInId, setNewInvInId] = useState();
  const [totalAmount, setTotalAmount] = useState(0);
  const [reports, setReports] = useState([]);
  const [reportData, setReportData] = useState([]);
  const [companiesForMainSearch, setCompaniesForMainSearch] = useState([]);
  const [storeForMainSearch, setStoreForMainSearch] = useState([]);
  const [supplierForMainSearch, setSuppliersForMainSearch] = useState([]);
  const [itemForMainSearch, setItemForMainSearch] = useState([]);
  const [customerForMainSearch, setCustomersForMainSearch] = useState([]);
  const [invoicesInForMainSearch, setInvoicesInForMainSearch] = useState([]);
  const [InvoicesOutForMainSearch, setInvoicesOutForMainSearch] = useState([]);
  const [reportsForMainSearch, setReportsForMainSearch] = useState([]);

  const logout = () => {
    fetch("/api/ct/out.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((response) => response.json())
      .then((result) => {
        if (result == "loggedOut") navigate("/login");
      })
      .catch((error) => console.error("Error:", error));
  };
  const refPharma = () => {
    fetch("/api/ct/pharmacy.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((response) => response.json())
      .then((result) => {
        if (result == "loggedOut") {
          navigate("/login");
        } else {
          setCompanies(result.comps || []);
          setCompaniesForMainSearch(result.comps || []);
          setStore(result.store || []);
          setStoreForMainSearch(result.store || []);
          setItem(result.item || []);
          setItemForMainSearch(result.item || []);
          setItemForSearch(result.item || []);
          setSuppliers(result.supplier || []);
          setSuppliersForMainSearch(result.supplier || []);
          setSupplierForSearch(result.supplier || []);
          setCustomers(result.customer || []);
          setCustomersForMainSearch(result.customer || []);
          setCustomersForSearch(result.customer || []);
        }
      })
      .catch((error) => console.error("Error:", error));
  };

  const refInv = () => {
    fetch("/api/ct/invoices.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((response) => response.json())
      .then((result) => {
        if (result == "loggedOut") {
          navigate("/login");
        } else {
          setInvoicesIn(result.invoicesIn || []);
          setInvoicesInForMainSearch(result.invoicesIn || []);
          setInvoicesOut(result.invoicesOut || []);
          setInvoicesOutForMainSearch(result.invoicesOut || []);
          setNewInvOutId(result.invoiceOutMaxId || 1);
          setNewInvInId(result.invoiceInMaxId || 1);
          setReports(result.reports || []);
          setReportsForMainSearch(result.reports || []);
        }
      })
      .catch((error) => console.error("Error:", error));
  };

  useEffect(() => {
    refPharma();
    refInv();
  }, [navigate]);

  const addToInv = () => {
    const editItemId = document.getElementById("selectedItemId");
    const getAdded = itemForCreateInvOut.find((i) => i.id == editItemId.value);
    if (!getAdded) {
      const editItemName = document.getElementById("selectedItemName");
      const editItemPrice = document.getElementById("selectedItemPrice");
      const editItemCount = document.getElementById("selectedItemCount");
      const editItemTotal = document.getElementById("selectedItemTotal");
      const newItem = {
        id: editItemId.value,
        name: editItemName.value,
        price: editItemPrice.value,
        count: editItemCount.value,
        total: editItemTotal.value,
      };
      var updatedItems = [];
      setItemForCreateInvOut((prevItems) => {
        updatedItems = [...prevItems, newItem];
        var tota = 0;
        updatedItems.forEach((i) => (tota += parseFloat(i.total)));
        setTotalAmount(tota);
        return updatedItems;
      });
    }
  };

  const addToInvIn = () => {
    const editItemId = document.getElementById("selectedItemIdInv");
    const getAdded = itemForCreateInvOut.find((i) => i.id == editItemId.value);
    if (!getAdded) {
      const editItemName = document.getElementById("selectedItemName");
      const editItemPrice = document.getElementById("selectedItemPrice");
      const editItemCount = document.getElementById("selectedItemCount");
      const editItemTotal = document.getElementById("selectedItemTotal");
      const newItem = {
        id: editItemId.value,
        name: editItemName.value,
        price: editItemPrice.value,
        count: editItemCount.value,
        total: editItemTotal.value,
      };
      var updatedItems = [];
      setItemForCreateInvIn((prevItems) => {
        updatedItems = [...prevItems, newItem];
        var tota = 0;
        updatedItems.forEach((i) => (tota += parseFloat(i.total)));
        setTotalAmount(tota);
        return updatedItems;
      });
    }
  };

  const createInvOut = () => {
    const selectedCustomerIdElement =
      document.getElementById("selectedCustomerId");
    const selectedCustomerId = selectedCustomerIdElement
      ? selectedCustomerIdElement.value.trim()
      : null;
    const total = totalAmount ?? 0;

    if (!newInvOutId || !selectedCustomerId) {
      console.error(
        "Missing required fields: newInvOutId or selectedCustomerId"
      );
      return;
    }

    const payload = {
      action: "out",
      newInvOutId,
      selectedCustomerId,
      total,
      itemForCreateInvOut,
    };
    console.log("Sending Data:", payload);

    fetch("/api/ct/insertInvoice.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then((response) => response.json())
      .then((result) => {
        if (result == "loggedOut") {
          navigate("/login");
        } else if (result == "True") {
          console.log("Invoice Added Successfully!");
          refInv();
        } else {
          console.error("Unexpected API response:", result);
        }
      })
      .catch((error) => console.error("Fetch Error:", error));

    setItemForCreateInvOut([]);
    setTotalAmount(0);
  };

  const createInvIn = () => {
    const selectedSupplierIdElement =
      document.getElementById("selectedSupplierId");
    const selectedSupplierId = selectedSupplierIdElement
      ? selectedSupplierIdElement.value.trim()
      : null;
    const total = totalAmount ?? 0;

    if (!newInvInId || !selectedSupplierId) {
      console.error(
        "Missing required fields: newInvInId or selectedSupplierId"
      );
      return;
    }

    const payload = {
      action: "in",
      newInvInId,
      selectedSupplierId,
      total,
      itemForCreateInvIn,
    };

    console.log("Sending Data:", payload);

    fetch("/api/ct/insertInvoice.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then((response) => response.json())
      .then((result) => {
        if (result == "loggedOut") {
          navigate("/login");
        } else if (result == "True") {
          console.log("Invoice Added Successfully!");
          refInv();
        } else {
          console.error("Unexpected API response:", result);
        }
      })
      .catch((error) => console.error("Fetch Error:", error));
    setItemForCreateInvIn([]);
    setTotalAmount(0);
  };

  const insertItem = () => {
    const itemName = document.querySelector("#itemName").value;
    const itemCode = document.querySelector("#itemCode").value;
    const itemCategory = document.querySelector("#itemCategory").value;
    const itemBuyPrice = document.querySelector("#itemBuyPrice").value;
    const itemSalePrice = document.querySelector("#itemSellPrice").value;
    const itemMiniQuantity = document.querySelector("#itemMinQuantity").value;
    const companyId = document.querySelector("#itemCompanySelect").value;
    const storeId = document.querySelector("#itemStoreSelect").value;

    fetch("/api/ct/inserter.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        action: "insertItem",
        itemName,
        itemCode,
        itemCategory,
        itemBuyPrice,
        itemSalePrice,
        itemMiniQuantity,
        companyId,
        storeId,
      }),
    })
      .then((response) => response.json())
      .then((result) => {
        if (result == "True") {
          console.log("done");
          refPharma();
        } else {
          console.log(result);
        }
      })
      .catch((error) => console.error("Error:", error));
  };

  const insertStore = () => {
    const storeName = document.querySelector("#storeName").value;
    const storeAddress = document.querySelector("#storeAddress").value;
    const storePhone = document.querySelector("#storePhone").value;
    const storeOtherDetails =
      document.querySelector("#storeOtherDetails").value;
    const storeStoreManager =
      document.querySelector("#storeStoreManager").value;

    fetch("/api/ct/inserter.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        action: "insertStore",
        storeName,
        storeAddress,
        storePhone,
        storeOtherDetails,
        storeStoreManager,
      }),
    })
      .then((response) => response.json())
      .then((result) => {
        if (result == "loggedOut") {
          navigate("/login");
        } else if (result == "True") {
          console.log("done");
          refPharma();
        } else {
          console.log(result);
        }
      })
      .catch((error) => console.error("Error:", error));
  };

  const insertCompany = () => {
    const companyCode = document.querySelector("#companyCode").value;
    const companyName = document.querySelector("#companyName").value;
    const companyAddress = document.querySelector("#companyAddress").value;
    const companyPhone = document.querySelector("#companyPhone").value;
    const companyDateCreated = document.querySelector(
      "#companyDateCreated"
    ).value;
    const companyOtherDetails = document.querySelector(
      "#companyOtherDetails"
    ).value;

    fetch("/api/ct/inserter.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        action: "insertCompany",
        companyCode,
        companyName,
        companyAddress,
        companyPhone,
        companyDateCreated,
        companyOtherDetails,
      }),
    })
      .then((response) => response.json())
      .then((result) => {
        if (result == "loggedOut") {
          navigate("/login");
        } else if (result == "True") {
          console.log("done");
          refPharma();
        } else {
          console.log(result);
        }
      })
      .catch((error) => console.error("Error:", error));
  };

  const insertCustomer = () => {
    const customerName = document.querySelector("#customerName").value;
    const customerGender = document.querySelector("#customerGender").value;
    const customerPhone = document.querySelector("#customerPhone").value;
    const customerAddress = document.querySelector("#customerAddress").value;
    const customerStartDate =
      document.querySelector("#customerStartDate").value;
    const customerBirthDate =
      document.querySelector("#customerBirthDate").value;
    const customerOtherDetails = document.querySelector(
      "#customerOtherDetails"
    ).value;

    fetch("/api/ct/inserter.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        action: "insertCustomer",
        customerName,
        customerGender,
        customerPhone,
        customerAddress,
        customerStartDate,
        customerBirthDate,
        customerOtherDetails,
      }),
    })
      .then((response) => response.json())
      .then((result) => {
        if (result == "loggedOut") {
          navigate("/login");
        } else if (result == "True") {
          console.log("done");
          refPharma();
        } else {
          console.log(result);
        }
      })
      .catch((error) => console.error("Error:", error));
  };

  const insertSupplier = () => {
    const supplierName = document.querySelector("#supplierName").value;
    const supplierPhone = document.querySelector("#supplierPhone").value;
    const supplierOwnerName =
      document.querySelector("#supplierOwnerName").value;
    const supplierOwnerPhone = document.querySelector(
      "#supplierOwnerPhone"
    ).value;
    const supplierManagerName = document.querySelector(
      "#supplierManagerName"
    ).value;
    const supplierManagerPhone = document.querySelector(
      "#supplierManagerPhone"
    ).value;
    const supplierAddress = document.querySelector("#supplierAddress").value;

    fetch("/api/ct/inserter.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        action: "insertSupplier",
        supplierName,
        supplierPhone,
        supplierOwnerName,
        supplierOwnerPhone,
        supplierManagerName,
        supplierManagerPhone,
        supplierAddress,
      }),
    })
      .then((response) => response.json())
      .then((result) => {
        if (result == "loggedOut") {
          navigate("/login");
        } else if (result == "True") {
          console.log("done");
          refPharma();
        } else {
          console.log(result);
        }
      })
      .catch((error) => console.error("Error:", error));
  };

  const getInvoiceIn = (id) => {
    const invoiceInId = id;
    fetch("/api/ct/invoiceDataGetter.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        action: "in",
        invoiceInId: invoiceInId,
      }),
    })
      .then((response) => response.json())
      .then((result) => {
        if (result == "loggedOut") {
          navigate("/login");
        } else if (result == true) {
          console.log(result);
        } else {
          console.log(result);
          setInvoicesDataIn(result || []);
        }
      })
      .catch((error) => console.error("Error:", error));
  };

  const getInvoiceOut = (id) => {
    const invoiceOutId = id;
    fetch("/api/ct/invoiceDataGetter.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        action: "out",
        invoiceOutId: invoiceOutId,
      }),
    })
      .then((response) => response.json())
      .then((result) => {
        if (result == "loggedOut") {
          navigate("/login");
        } else if (result == true) {
          console.log(result);
        } else {
          console.log(result);
          setInvoicesDataOut(result || []);
        }
      })
      .catch((error) => console.error("Error:", error));
  };

  const getReportData = (id) => {
    fetch("/api/ct/reportDataGetter.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: id,
      }),
    })
      .then((response) => response.json())
      .then((result) => {
        if (result == "loggedOut") {
          navigate("/login");
        } else if (result == true) {
          console.log(result);
        } else {
          console.log(result);
          setReportData(result || []);
        }
      })
      .catch((error) => console.error("Error:", error));
  };

  const selectCustomer = (id, name) => {
    const editCustomerId = document.getElementById("selectedCustomerId");
    const editCustomerName = document.getElementById("selectedCustomerName");
    editCustomerId.value = id;
    editCustomerName.value = name;
  };

  const selectSupplier = (id, name) => {
    //const selectedCustomer = customer.find((c) => c.id == id);
    const editSupplierId = document.getElementById("selectedSupplierId");
    const editSupplierName = document.getElementById("selectedSupplierName");
    editSupplierId.value = id;
    editSupplierName.value = name;
  };

  const selectItem = (id, name) => {
    const selectedItem = item.find((c) => c.id == id);
    document.getElementById("selectedItemCount").value = 1;

    const editItemId = document.getElementById("selectedItemId");
    const editItemName = document.getElementById("selectedItemName");
    const editItemPrice = document.getElementById("selectedItemPrice");
    editItemId.value = id;
    editItemName.value = name;
    editItemPrice.value = selectedItem.salePrice;
    document.getElementById("selectedItemTotal").value = selectedItem.salePrice;
  };

  const selectItemInvIn = (id, name) => {
    const selectedItem = item.find((c) => c.id == id);
    document.getElementById("selectedItemCount").value = 1;

    const editItemId = document.getElementById("selectedItemIdInv");
    const editItemName = document.getElementById("selectedItemName");
    const editItemPrice = document.getElementById("selectedItemPrice");
    editItemId.value = id;
    editItemName.value = name;
    editItemPrice.value = selectedItem.buyPrice;
    document.getElementById("selectedItemTotal").value = selectedItem.buyPrice;
  };

  const deleter = (target) => {
    var checkerTarget = "";
    if (target == "company") checkerTarget = ".idCompanyCheck";
    else if (target == "customer") checkerTarget = ".idCustomerCheck";
    else if (target == "store") checkerTarget = ".idStoreCheck";
    else if (target == "supplier") checkerTarget = ".idSupplierCheck";
    else if (target == "invoiceIn") checkerTarget = ".idInvoiceInCheck";
    else if (target == "invoiceOut") checkerTarget = ".idInvoiceOutCheck";
    else if (target == "item") checkerTarget = ".idItemCheck";

    const checkedBoxes = document.querySelectorAll(`${checkerTarget}:checked`);
    if (checkedBoxes.length === 0) {
      console.log("No items selected for deletion.");
      return;
    }

    checkedBoxes.forEach((el) =>
      fetch("/api/ct/deleter.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          target: target,
          id: el.id,
        }),
      })
        .then((response) => response.json())
        .then((result) => {
          if (result == "loggedOut") {
            navigate("/login");
          } else if (result == "True") {
            console.log("done");
            refPharma();
            refInv();
          } else if (result == "ErrDl:1451") {
            console.log(
              "Data in another info, so delete the info first, OBJ(ID): " +
                el.id
            );
          } else console.log(result + ", OBJ(ID): " + el.id);
        })
        .catch((error) => console.error("Error:", error))
    );
  };

  const delItemFromIn = (id) => {
    setItemForCreateInvOut((prevItems) =>
      prevItems.filter((item) => item.id !== id)
    );
    setItemForCreateInvOut((prevItems) => {
      var tota = 0;
      prevItems.forEach((i) => (tota += parseFloat(i.total)));
      setTotalAmount(tota);
      return prevItems;
    });
  };

  const delItemFromInIn = (id) => {
    setItemForCreateInvIn((prevItems) =>
      prevItems.filter((item) => item.id !== id)
    );

    setItemForCreateInvIn((prevItems) => {
      var tota = 0;
      prevItems.forEach((i) => (tota += parseFloat(i.total)));
      setTotalAmount(tota);
      return prevItems;
    });
  };

  const handleMainBarSearch = (e) => {
    if (activeSection == "companies") {
      let filteredCompanies = [];
      filteredCompanies = companies.filter((c) =>
        c.name.toLowerCase().includes(e.target.value)
      );
      setCompaniesForMainSearch(filteredCompanies);
    } else if (activeSection == "customers") {
      let filteredCustomers = [];
      filteredCustomers = customer.filter((c) =>
        c.name.toLowerCase().includes(e.target.value)
      );
      setCustomersForMainSearch(filteredCustomers);
    } else if (activeSection == "inventory") {
      let filteredStores = [];
      filteredStores = store.filter((c) =>
        c.name.toLowerCase().includes(e.target.value)
      );
      setStoreForMainSearch(filteredStores);
    } else if (activeSection == "items") {
      let filteredItems = [];
      filteredItems = item.filter((c) =>
        c.name.toLowerCase().includes(e.target.value)
      );
      setItemForMainSearch(filteredItems);
    } else if (activeSection == "suppliers") {
      let filteredSupplier = [];
      filteredSupplier = suppliers.filter((c) =>
        c.name.toLowerCase().includes(e.target.value)
      );
      setSuppliersForMainSearch(filteredSupplier);
    } else if (activeSection == "InvoiceIn") {
      let filteredInvoicesIn = [];
      filteredInvoicesIn = invoicesIn.filter((c) =>
        c.id.toLowerCase().includes(e.target.value)
      );
      setInvoicesInForMainSearch(filteredInvoicesIn);
    } else if (activeSection == "InvoiceOut") {
      let filteredInvoicesOut = [];
      filteredInvoicesOut = invoicesOut.filter((c) =>
        c.id.toLowerCase().includes(e.target.value)
      );
      setInvoicesOutForMainSearch(filteredInvoicesOut);
    } else if (activeSection == "Reports") {
      let filteredReports = [];
      filteredReports = reports.filter((c) =>
        c.date_created.toLowerCase().includes(e.target.value)
      );
      setReportsForMainSearch(filteredReports);
    }
  };

  const handleCustomerSelect = (e) => {
    let filteredCustomers = [];
    filteredCustomers = customer.filter((c) =>
      c.name.toLowerCase().includes(e.target.value)
    );
    setCustomersForSearch(filteredCustomers);
  };

  const handleSupplierSelect = (e) => {
    let filteredSupplier = [];
    filteredSupplier = suppliers.filter((c) =>
      c.name.toLowerCase().includes(e.target.value)
    );
    setSupplierForSearch(filteredSupplier);
  };

  const handleItemSelect = (e) => {
    let filteredItem = [];
    filteredItem = item.filter((c) =>
      c.name.toLowerCase().includes(e.target.value)
    );
    setItemForSearch(filteredItem);
  };

  const setItemPriceForInvOut = (e) => {
    const editItemId = document.getElementById("selectedItemId");
    const selectedItem = item.find((c) => c.id == editItemId.value);
    const editItemTotal = document.getElementById("selectedItemTotal");
    editItemTotal.value = e.target.value * selectedItem.salePrice;
  };

  const setItemPriceForInvIn = (e) => {
    const editItemId = document.getElementById("selectedItemIdInv");
    const selectedItem = item.find((c) => c.id == editItemId.value);
    const editItemTotal = document.getElementById("selectedItemTotal");
    editItemTotal.value = e.target.value * selectedItem.buyPrice;
  };

  const togglePopup = () => {
    setShowPopup((prev) => !prev);
  };

  const togglePopup2 = () => {
    setShowPopup2((prev) => !prev);
  };

  const togglePopup3 = (id, type) => {
    if (type.toLowerCase() == "in") {
      setShowPopup3((prev) => !prev);
      getInvoiceIn(id);
    } else {
      setShowPopup4((prev) => !prev);
      getInvoiceOut(id);
    }
  };

  return (
    <div className="home">
      <Sidebar setActiveSection={setActiveSection} />
      <div className="search">
        <input
          className="search-bar"
          type="text"
          placeholder="Search all(name) invoice(id) reports(date)"
          onChange={handleMainBarSearch}
        />
        <button className="search-button">
          <FontAwesomeIcon icon={faSearch} className="search-icon" />
        </button>
        <div className="user-icon" onClick={logout}>
          <FontAwesomeIcon
            style={{ color: "#6c6f75" }}
            size="xl"
            icon={faUser}
          />
        </div>
      </div>
      <div className="content">
        {!activeSection && (
          <div>
            <h2 className="welcome">
              Welcome to this pharmacy managment system
            </h2>
            <h4>choose what you need from the dashboard</h4>
          </div>
        )}

        {activeSection === "companies" && (
          <div className="company-page">
            <h2>Companies</h2>
            <div className="company-table">
              <div className="table-item header">
                <p></p>
                <p>ID</p>
                <p>Code</p>
                <p>Name</p>
                <p>Address</p>
                <p>Phone</p>
                <p>Date Created</p>
                <p>Other Details</p>
              </div>
              {companiesForMainSearch.length > 0 ? (
                companiesForMainSearch.map((item) => (
                  <div key={item.id} className="table-item">
                    <input
                      type="checkbox"
                      id={item.id}
                      className="idCompanyCheck"
                    />
                    <p>{item.id}</p>
                    <p>{item.code}</p>
                    <p>{item.name}</p>
                    <p>{item.address}</p>
                    <p>{item.phone}</p>
                    <p>{item.dateCreated}</p>
                    <p>{item.otherDetails}</p>
                  </div>
                ))
              ) : (
                <p>No company data available.</p>
              )}
            </div>
            <div>
              <button className="add2" onClick={togglePopup}>
                <FontAwesomeIcon
                  icon={faPlus}
                  style={{ color: "#ffffff" }}
                  size="2xl"
                />
              </button>
              <br />
              <button className="delete" onClick={() => deleter("company")}>
                <FontAwesomeIcon
                  icon={faTrash}
                  style={{ color: "#ffffff" }}
                  size="xl"
                />
              </button>
            </div>
            {showPopup && (
              <div className="popup">
                <div className="popup-content">
                  <h2>Add Company</h2>
                  <input
                    type="input"
                    placeholder="add company code"
                    id="companyCode"
                  />
                  <br />
                  <input
                    type="input"
                    placeholder="add company name"
                    id="companyName"
                  />
                  <br />

                  <input
                    type="input"
                    placeholder="add company address"
                    id="companyAddress"
                  />
                  <br />

                  <input
                    type="input"
                    placeholder="add company phone"
                    id="companyPhone"
                  />
                  <br />

                  <input
                    type="date"
                    placeholder="add company date"
                    id="companyDateCreated"
                  />
                  <br />

                  <input
                    type="input"
                    placeholder="add company other details"
                    id="companyOtherDetails"
                  />
                  <button className="x" onClick={togglePopup}>
                    X
                  </button>
                  <button className="add3" onClick={insertCompany}>
                    Add
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {activeSection === "customers" && (
          <div className="company-page">
            <h2>Customers</h2>
            <div className="company-table">
              <div className="table-item header">
                <p></p>
                <p>ID</p>
                <p>Name</p>
                <p>Gender</p>
                <p>Phone</p>
                <p>Address</p>
                <p>Start Date</p>
                <p>Birth Date</p>
                <p>Other Details</p>
              </div>
              {customerForMainSearch.length > 0 ? (
                customerForMainSearch.map((item) => (
                  <div key={item.id} className="table-item">
                    <input
                      type="checkbox"
                      id={item.id}
                      className="idCustomerCheck"
                    />
                    <p>{item.id}</p>
                    <p>{item.name}</p>
                    <p>{item.gender}</p>
                    <p>{item.phone}</p>
                    <p>{item.address}</p>
                    <p>{item.startDate}</p>
                    <p>{item.birthDate}</p>
                    <p>{item.otherDetails}</p>
                  </div>
                ))
              ) : (
                <p>No customer data available.</p>
              )}
            </div>
            <div>
              <button className="add2" onClick={togglePopup}>
                <FontAwesomeIcon
                  icon={faPlus}
                  style={{ color: "#ffffff" }}
                  size="2xl"
                />
              </button>
              <br />
              <button className="delete" onClick={() => deleter("customer")}>
                <FontAwesomeIcon
                  icon={faTrash}
                  style={{ color: "#ffffff" }}
                  size="xl"
                />
              </button>
            </div>
            {showPopup && (
              <div className="popup">
                <div className="popup-content">
                  <h2>Add Customer</h2>
                  <input
                    type="input"
                    placeholder="add customer name"
                    id="customerName"
                  />
                  <br />
                  <input
                    type="input"
                    placeholder="add customer gender"
                    id="customerGender"
                  />
                  <br />

                  <input
                    type="input"
                    placeholder="add customer phone"
                    id="customerPhone"
                  />
                  <br />

                  <input
                    type="input"
                    placeholder="add customer address"
                    id="customerAddress"
                  />
                  <br />
                  <input
                    type="date"
                    placeholder="add customer start date"
                    id="customerStartDate"
                  />
                  <br />
                  <input
                    type="date"
                    placeholder="add customer birth date"
                    id="customerBirthDate"
                  />
                  <br />
                  <input
                    type="input"
                    placeholder="add customer other details"
                    id="customerOtherDetails"
                  />
                  <button className="x" onClick={togglePopup}>
                    X
                  </button>
                  <button className="add3" onClick={insertCustomer}>
                    Add
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {activeSection === "inventory" && (
          <div className="company-page">
            <h2>Inventory</h2>
            <div className="company-table">
              <div className="table-item header">
                <p></p>
                <p>ID</p>
                <p>Name</p>
                <p>Address</p>
                <p>Phone</p>
                <p>Other Details</p>
                <p>Inventory Manager</p>
              </div>
              {storeForMainSearch.length > 0 ? (
                storeForMainSearch.map((item) => (
                  <div key={item.id} className="table-item">
                    <input
                      type="checkbox"
                      id={item.id}
                      className="idStoreCheck"
                    />
                    <p>{item.id}</p>
                    <p>{item.name}</p>
                    <p>{item.address}</p>
                    <p>{item.phone}</p>
                    <p>{item.otherDetails}</p>
                    <p>{item.storeManager}</p>
                  </div>
                ))
              ) : (
                <p>No inventory data available.</p>
              )}
            </div>
            <div>
              <button className="add2" onClick={togglePopup}>
                <FontAwesomeIcon
                  icon={faPlus}
                  style={{ color: "#ffffff" }}
                  size="2xl"
                />
              </button>
              <br />
              <button className="delete" onClick={() => deleter("store")}>
                <FontAwesomeIcon
                  icon={faTrash}
                  style={{ color: "#ffffff" }}
                  size="xl"
                />
              </button>
            </div>
            {showPopup && (
              <div className="popupInv">
                <div className="popup-content">
                  <h2>Add Inventory</h2>
                  <input
                    type="input"
                    placeholder="add inventory name"
                    id="storeName"
                  />
                  <br />
                  <input
                    type="input"
                    placeholder="add inventory address"
                    id="storeAddress"
                  />
                  <br />
                  <input
                    type="input"
                    placeholder="add inventory phone"
                    id="storePhone"
                  />
                  <br />
                  <input
                    type="input"
                    placeholder="add inventory other details"
                    id="storeOtherDetails"
                  />
                  <br />
                  <input
                    type="input"
                    placeholder="add inventory manager"
                    id="storeStoreManager"
                  />
                  <button className="xInv" onClick={togglePopup}>
                    X
                  </button>
                  <button className="add3" onClick={insertStore}>
                    Add
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {activeSection === "items" && (
          <div className="company-page">
            <h2>Items</h2>
            <div className="company-table">
              <div className="table-item header">
                <p></p>
                <p>ID</p>
                <p>Name</p>
                <p>Code</p>
                <p>Category</p>
                <p>Company Name</p>
                <p>Store Name</p>
                <p>Buy Price</p>
                <p>Sell Price</p>
                <p>Minimum quantity</p>
              </div>
              {itemForMainSearch.length > 0 ? (
                itemForMainSearch.map((item) => (
                  <div key={item.id} className="table-item">
                    <input
                      type="checkbox"
                      id={item.id}
                      className="idItemCheck"
                    />
                    <p>{item.id}</p>
                    <p>{item.name}</p>
                    <p>{item.code}</p>
                    <p>{item.category}</p>
                    <p>{item.company_name}</p>
                    <p>{item.store_name}</p>
                    <p>{item.buyPrice}</p>
                    <p>{item.salePrice}</p>
                    <p>{item.minimumQuantity}</p>
                  </div>
                ))
              ) : (
                <p>No item data available.</p>
              )}
            </div>
            <div>
              <button className="add2" onClick={togglePopup}>
                <FontAwesomeIcon
                  icon={faPlus}
                  style={{ color: "#ffffff" }}
                  size="2xl"
                />
              </button>
              <br />
              <button className="delete" onClick={() => deleter("item")}>
                <FontAwesomeIcon
                  icon={faTrash}
                  style={{ color: "#ffffff" }}
                  size="xl"
                />
              </button>
            </div>
            {showPopup && (
              <div className="popup">
                <div className="popup-content">
                  <h2>Add Item</h2>
                  <input
                    type="input"
                    id="itemName"
                    placeholder="add item name"
                  />
                  <br />
                  <input
                    type="input"
                    id="itemCode"
                    placeholder="add item code"
                  />
                  <br />
                  <input
                    type="input"
                    id="itemCategory"
                    placeholder="add item category"
                  />
                  <br />
                  <input
                    type="number"
                    id="itemBuyPrice"
                    placeholder="add item buy price"
                  />
                  <br />
                  <input
                    type="number"
                    id="itemSellPrice"
                    placeholder="add item sell price"
                  />
                  <br />
                  <input
                    type="number"
                    id="itemMinQuantity"
                    placeholder="add item minimum quantity"
                  />
                  <br />
                  <select
                    className="company-select"
                    id="itemCompanySelect"
                    name="company-select"
                  >
                    <option hidden>Select Company</option>
                    {companies.length > 0 ? (
                      companies.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.name}
                        </option>
                      ))
                    ) : (
                      <option value="no-company">No company available</option>
                    )}
                  </select>
                  <br />
                  <select
                    className="store-select"
                    id="itemStoreSelect"
                    name="store-select"
                  >
                    <option hidden>Select Inventory</option>
                    {store.length > 0 ? (
                      store.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.name}
                        </option>
                      ))
                    ) : (
                      <option value="no-store">No store available</option>
                    )}
                  </select>
                  <br />
                  <button className="xIte" onClick={togglePopup}>
                    X
                  </button>
                  <button className="add3" onClick={insertItem}>
                    Add
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {activeSection === "suppliers" && (
          <div className="company-page">
            <h2>Suppliers</h2>
            <div className="company-table">
              <div className="table-item header">
                <p></p>
                <p>ID</p>
                <p>Name</p>
                <p>Phone</p>
                <p>Owner Name</p>
                <p>Owner Phone</p>
                <p>Manager Name</p>
                <p>Manager Phone</p>
                <p>Address</p>
              </div>
              {supplierForMainSearch.length > 0 ? (
                supplierForMainSearch.map((item) => (
                  <div key={item.id} className="table-item">
                    <input
                      type="checkbox"
                      id={item.id}
                      className="idSupplierCheck"
                    />
                    <p>{item.id}</p>
                    <p>{item.name}</p>
                    <p>{item.phone}</p>
                    <p>{item.ownerName}</p>
                    <p>{item.ownerPhone}</p>
                    <p>{item.managerName}</p>
                    <p>{item.managerPhone}</p>
                    <p>{item.address}</p>
                  </div>
                ))
              ) : (
                <p>No supplier data available.</p>
              )}
            </div>
            <div>
              <button className="add2" onClick={togglePopup}>
                <FontAwesomeIcon
                  icon={faPlus}
                  style={{ color: "#ffffff" }}
                  size="2xl"
                />
              </button>
              <br />
              <button className="delete" onClick={() => deleter("supplier")}>
                <FontAwesomeIcon
                  icon={faTrash}
                  style={{ color: "#ffffff" }}
                  size="xl"
                />
              </button>
            </div>
            {showPopup && (
              <div className="popup">
                <div className="popup-content">
                  <h2>Add Supplier</h2>
                  <input
                    type="input"
                    placeholder="add supplier name"
                    id="supplierName"
                  />
                  <br />
                  <input
                    type="input"
                    placeholder="add supplier phone"
                    id="supplierPhone"
                  />
                  <br />
                  <input
                    type="input"
                    placeholder="add owner name"
                    id="supplierOwnerName"
                  />
                  <br />

                  <input
                    type="input"
                    placeholder="add owner phone"
                    id="supplierOwnerPhone"
                  />
                  <br />

                  <input
                    type="input"
                    placeholder="add manager name"
                    id="supplierManagerName"
                  />
                  <br />

                  <input
                    type="input"
                    placeholder="add manager phone"
                    id="supplierManagerPhone"
                  />
                  <br />
                  <input
                    type="input"
                    placeholder="add address"
                    id="supplierAddress"
                  />

                  <button className="xSup" onClick={togglePopup}>
                    X
                  </button>
                  <button className="add3" onClick={insertSupplier}>
                    Add
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {activeSection === "InvoiceIn" && (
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
        )}

        {activeSection === "InvoiceOut" && (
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
        )}

        {activeSection === "createInvoiceOut" && (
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
        )}

        {activeSection === "createInvoiceIn" && (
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
        )}

        {activeSection === "Reports" && (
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
        )}
      </div>
    </div>
  );
}

export default Home;
