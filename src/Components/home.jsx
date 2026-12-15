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
import { apiPost } from "../api/client";
import Companies from "./sections/Companies";
import Customers from "./sections/Customers";
import Inventory from "./sections/Inventory";
import Items from "./sections/Items";
import Suppliers from "./sections/Suppliers";
import InvoicesIn from "./sections/InvoicesIn";
import InvoicesOut from "./sections/InvoicesOut";
import CreateInvoiceOut from "./sections/CreateInvoiceOut";
import CreateInvoiceIn from "./sections/CreateInvoiceIn";
import Reports from "./sections/Reports";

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
    apiPost("out.php")
      .then((result) => {
        if (result == "loggedOut") navigate("/login");
      })
      .catch((error) => console.error("Error:", error));
  };
  const refPharma = () => {
    apiPost("pharmacy.php")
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
    apiPost("invoices.php")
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

    apiPost("insertInvoice.php", payload)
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

    apiPost("insertInvoice.php", payload)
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

    apiPost("inserter.php", {
      action: "insertItem",
      itemName,
      itemCode,
      itemCategory,
      itemBuyPrice,
      itemSalePrice,
      itemMiniQuantity,
      companyId,
      storeId,
    })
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

    apiPost("inserter.php", {
      action: "insertStore",
      storeName,
      storeAddress,
      storePhone,
      storeOtherDetails,
      storeStoreManager,
    })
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

    apiPost("inserter.php", {
      action: "insertCompany",
      companyCode,
      companyName,
      companyAddress,
      companyPhone,
      companyDateCreated,
      companyOtherDetails,
    })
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

    apiPost("inserter.php", {
      action: "insertCustomer",
      customerName,
      customerGender,
      customerPhone,
      customerAddress,
      customerStartDate,
      customerBirthDate,
      customerOtherDetails,
    })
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

    apiPost("inserter.php", {
      action: "insertSupplier",
      supplierName,
      supplierPhone,
      supplierOwnerName,
      supplierOwnerPhone,
      supplierManagerName,
      supplierManagerPhone,
      supplierAddress,
    })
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
    apiPost("invoiceDataGetter.php", {
      action: "in",
      invoiceInId: invoiceInId,
    })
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
    apiPost("invoiceDataGetter.php", {
      action: "out",
      invoiceOutId: invoiceOutId,
    })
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
    apiPost("reportDataGetter.php", {
      id: id,
    })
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
      apiPost("deleter.php", {
        target: target,
        id: el.id,
      })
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
          <Companies
            companiesForMainSearch={companiesForMainSearch}
            showPopup={showPopup}
            togglePopup={togglePopup}
            insertCompany={insertCompany}
            deleter={deleter}
          />
        )}

        {activeSection === "customers" && (
          <Customers
            customerForMainSearch={customerForMainSearch}
            showPopup={showPopup}
            togglePopup={togglePopup}
            insertCustomer={insertCustomer}
            deleter={deleter}
          />
        )}

        {activeSection === "inventory" && (
          <Inventory
            storeForMainSearch={storeForMainSearch}
            showPopup={showPopup}
            togglePopup={togglePopup}
            insertStore={insertStore}
            deleter={deleter}
          />
        )}

        {activeSection === "items" && (
          <Items
            itemForMainSearch={itemForMainSearch}
            companies={companies}
            store={store}
            showPopup={showPopup}
            togglePopup={togglePopup}
            insertItem={insertItem}
            deleter={deleter}
          />
        )}

        {activeSection === "suppliers" && (
          <Suppliers
            supplierForMainSearch={supplierForMainSearch}
            showPopup={showPopup}
            togglePopup={togglePopup}
            insertSupplier={insertSupplier}
            deleter={deleter}
          />
        )}

        {activeSection === "InvoiceIn" && (
          <InvoicesIn
            invoicesInForMainSearch={invoicesInForMainSearch}
            showPopup2={showPopup2}
            togglePopup2={togglePopup2}
            getInvoiceIn={getInvoiceIn}
            invoicesDataIn={invoicesDataIn}
            deleter={deleter}
            setActiveSection={setActiveSection}
          />
        )}

        {activeSection === "InvoiceOut" && (
          <InvoicesOut
            InvoicesOutForMainSearch={InvoicesOutForMainSearch}
            showPopup2={showPopup2}
            togglePopup2={togglePopup2}
            getInvoiceOut={getInvoiceOut}
            invoicesDataOut={invoicesDataOut}
            deleter={deleter}
            setActiveSection={setActiveSection}
          />
        )}

        {activeSection === "createInvoiceOut" && (
          <CreateInvoiceOut
            newInvOutId={newInvOutId}
            customerForSearch={customerForSearch}
            selectCustomer={selectCustomer}
            handleCustomerSelect={handleCustomerSelect}
            itemForSearch={itemForSearch}
            selectItem={selectItem}
            handleItemSelect={handleItemSelect}
            setItemPriceForInvOut={setItemPriceForInvOut}
            addToInv={addToInv}
            itemForCreateInvOut={itemForCreateInvOut}
            delItemFromIn={delItemFromIn}
            totalAmount={totalAmount}
            createInvOut={createInvOut}
          />
        )}

        {activeSection === "createInvoiceIn" && (
          <CreateInvoiceIn
            newInvInId={newInvInId}
            supplierForSearch={supplierForSearch}
            selectSupplier={selectSupplier}
            handleSupplierSelect={handleSupplierSelect}
            itemForSearch={itemForSearch}
            selectItemInvIn={selectItemInvIn}
            handleItemSelect={handleItemSelect}
            setItemPriceForInvIn={setItemPriceForInvIn}
            addToInvIn={addToInvIn}
            itemForCreateInvIn={itemForCreateInvIn}
            delItemFromInIn={delItemFromInIn}
            totalAmount={totalAmount}
            createInvIn={createInvIn}
          />
        )}

        {activeSection === "Reports" && (
          <Reports
            reportsForMainSearch={reportsForMainSearch}
            showPopup2={showPopup2}
            togglePopup2={togglePopup2}
            getReportData={getReportData}
            reportData={reportData}
            togglePopup3={togglePopup3}
            showPopup3={showPopup3}
            setShowPopup3={setShowPopup3}
            invoicesDataIn={invoicesDataIn}
            showPopup4={showPopup4}
            setShowPopup4={setShowPopup4}
            invoicesDataOut={invoicesDataOut}
          />
        )}
      </div>
    </div>
  );
}

export default Home;
