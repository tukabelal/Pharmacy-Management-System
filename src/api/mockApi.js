// Sample data for the live demo.
//
// These screens talk to a PHP API under /api/ct/, and that API is not part of
// this repository (see the README). On GitHub Pages there is nothing to answer
// those requests, so src/api/client.js falls back to the answers below. That is
// why the tables show rows instead of "No data available".
//
// The records are made up for the demo. They are not real patients, suppliers
// or stock, and nothing is saved: a record you add or delete here lives in
// memory until the page is reloaded.

const seed = {
  companies: [
    { id: "1", code: "EVA", name: "EVA Pharma", address: "El Obour, Cairo", phone: "0223456789", dateCreated: "2026-01-12", otherDetails: "Net 30" },
    { id: "2", code: "AMO", name: "Amoun Pharmaceutical", address: "El Salam City, Cairo", phone: "0226551234", dateCreated: "2026-01-20", otherDetails: "Net 45" },
    { id: "3", code: "MEM", name: "Memphis Pharmaceuticals", address: "6th of October, Giza", phone: "0238201234", dateCreated: "2026-02-03", otherDetails: "Cash on delivery" },
    { id: "4", code: "NOV", name: "Novartis Egypt", address: "Nasr City, Cairo", phone: "0224012345", dateCreated: "2026-02-18", otherDetails: "Net 60" },
  ],
  stores: [
    { id: "1", name: "Main Store", address: "El Geish Street, Tanta", phone: "0403331234", otherDetails: "Ground floor", storeManager: "Hassan Adel" },
    { id: "2", name: "Branch Store", address: "Said Street, Tanta", phone: "0403335678", otherDetails: "Cold room for insulin", storeManager: "Mona Farid" },
    { id: "3", name: "Back Store", address: "El Geish Street, Tanta", phone: "0403339012", otherDetails: "Overflow stock", storeManager: "Hassan Adel" },
  ],
  items: [
    { id: "1", name: "Paracetamol 500mg", code: "PCM500", category: "Painkiller", company_name: "EVA Pharma", store_name: "Main Store", buyPrice: "12.50", salePrice: "18.00", minimumQuantity: "40" },
    { id: "2", name: "Amoxicillin 500mg", code: "AMX500", category: "Antibiotic", company_name: "Amoun Pharmaceutical", store_name: "Main Store", buyPrice: "45.00", salePrice: "62.00", minimumQuantity: "25" },
    { id: "3", name: "Omeprazole 20mg", code: "OMP20", category: "Antacid", company_name: "Memphis Pharmaceuticals", store_name: "Branch Store", buyPrice: "38.00", salePrice: "55.00", minimumQuantity: "20" },
    { id: "4", name: "Vitamin D3 5000IU", code: "VD35000", category: "Supplement", company_name: "EVA Pharma", store_name: "Main Store", buyPrice: "60.00", salePrice: "85.00", minimumQuantity: "15" },
    { id: "5", name: "Metformin 850mg", code: "MET850", category: "Diabetes", company_name: "Novartis Egypt", store_name: "Branch Store", buyPrice: "30.00", salePrice: "44.00", minimumQuantity: "30" },
    { id: "6", name: "Insulin Glargine", code: "INSGLA", category: "Diabetes", company_name: "Novartis Egypt", store_name: "Branch Store", buyPrice: "210.00", salePrice: "265.00", minimumQuantity: "10" },
    { id: "7", name: "Cough Syrup 120ml", code: "CGH120", category: "Cough", company_name: "Memphis Pharmaceuticals", store_name: "Back Store", buyPrice: "22.00", salePrice: "34.00", minimumQuantity: "20" },
  ],
  suppliers: [
    { id: "1", name: "Ibn Sina Pharma", phone: "0223451111", ownerName: "Ahmed Selim", ownerPhone: "01001234567", managerName: "Karim Fouad", managerPhone: "01007654321", address: "El Marg, Cairo" },
    { id: "2", name: "United Company for Pharmacies", phone: "0223452222", ownerName: "Nadia Kamal", ownerPhone: "01112345678", managerName: "Sherif Amin", managerPhone: "01118765432", address: "El Mohandessin, Giza" },
    { id: "3", name: "Delta Medical Supplies", phone: "0403334444", ownerName: "Tarek Helal", ownerPhone: "01223456789", managerName: "Yara Sami", managerPhone: "01229876543", address: "El Geish Street, Tanta" },
  ],
  customers: [
    { id: "1", name: "Sara Mahmoud", gender: "Female", phone: "01001112233", address: "El Bahr Street, Tanta", startDate: "2026-03-02", birthDate: "1994-07-19", otherDetails: "Chronic: hypertension" },
    { id: "2", name: "Omar Khaled", gender: "Male", phone: "01112223344", address: "Said Street, Tanta", startDate: "2026-03-14", birthDate: "1988-11-05", otherDetails: "—" },
    { id: "3", name: "Hoda Ibrahim", gender: "Female", phone: "01223334455", address: "El Gaish Street, Tanta", startDate: "2026-04-01", birthDate: "1971-02-23", otherDetails: "Allergic to penicillin" },
    { id: "4", name: "Youssef Adel", gender: "Male", phone: "01034445566", address: "Sidi El Sayed, Tanta", startDate: "2026-04-19", birthDate: "2001-09-30", otherDetails: "—" },
    { id: "5", name: "Mariam Fouad", gender: "Female", phone: "01145556677", address: "El Salam Street, Tanta", startDate: "2026-05-06", birthDate: "1996-12-11", otherDetails: "Monthly refill" },
  ],
  invoicesIn: [
    { id: "1001", emp_name: "Tuka Belal", supp_name: "Ibn Sina Pharma", dateCreated: "2026-05-11", total: "1250.00" },
    { id: "1002", emp_name: "Tuka Belal", supp_name: "United Company for Pharmacies", dateCreated: "2026-05-18", total: "860.50" },
    { id: "1003", emp_name: "Hassan Adel", supp_name: "Delta Medical Supplies", dateCreated: "2026-05-26", total: "2140.00" },
    { id: "1004", emp_name: "Tuka Belal", supp_name: "Ibn Sina Pharma", dateCreated: "2026-06-02", total: "975.25" },
  ],
  invoicesOut: [
    { id: "2001", customer_name: "Sara Mahmoud", emp_name: "Tuka Belal", dateCreated: "2026-05-12", price: "180.00", discount: "10.00", total: "170.00" },
    { id: "2002", customer_name: "Omar Khaled", emp_name: "Hassan Adel", dateCreated: "2026-05-15", price: "62.00", discount: "0.00", total: "62.00" },
    { id: "2003", customer_name: "Hoda Ibrahim", emp_name: "Tuka Belal", dateCreated: "2026-05-21", price: "320.00", discount: "20.00", total: "300.00" },
    { id: "2004", customer_name: "Youssef Adel", emp_name: "Mona Farid", dateCreated: "2026-05-29", price: "85.00", discount: "5.00", total: "80.00" },
    { id: "2005", customer_name: "Mariam Fouad", emp_name: "Tuka Belal", dateCreated: "2026-06-03", price: "265.00", discount: "0.00", total: "265.00" },
  ],
  reports: [
    { id: "1", total: "170.00", date_created: "2026-05-12" },
    { id: "2", total: "62.00", date_created: "2026-05-15" },
    { id: "3", total: "300.00", date_created: "2026-05-21" },
    { id: "4", total: "1250.00", date_created: "2026-05-11" },
  ],
  invoiceInLines: {
    "1001": [
      { itemId: "1", item_name: "Paracetamol 500mg", itemCount: "40", buyPrice: "12.50", total_price: "500.00" },
      { itemId: "4", item_name: "Vitamin D3 5000IU", itemCount: "12", buyPrice: "60.00", total_price: "720.00" },
    ],
    "1002": [
      { itemId: "2", item_name: "Amoxicillin 500mg", itemCount: "19", buyPrice: "45.00", total_price: "855.00" },
    ],
    "1003": [
      { itemId: "6", item_name: "Insulin Glargine", itemCount: "10", buyPrice: "210.00", total_price: "2100.00" },
    ],
    "1004": [
      { itemId: "3", item_name: "Omeprazole 20mg", itemCount: "25", buyPrice: "38.00", total_price: "950.00" },
    ],
  },
  invoiceOutLines: {
    "2001": [
      { itemId: "1", item_name: "Paracetamol 500mg", itemCount: "5", salePrice: "18.00", total_price: "90.00" },
      { itemId: "3", item_name: "Omeprazole 20mg", itemCount: "1", salePrice: "55.00", total_price: "55.00" },
    ],
    "2002": [
      { itemId: "2", item_name: "Amoxicillin 500mg", itemCount: "1", salePrice: "62.00", total_price: "62.00" },
    ],
    "2003": [
      { itemId: "6", item_name: "Insulin Glargine", itemCount: "1", salePrice: "265.00", total_price: "265.00" },
    ],
    "2004": [
      { itemId: "4", item_name: "Vitamin D3 5000IU", itemCount: "1", salePrice: "85.00", total_price: "85.00" },
    ],
    "2005": [
      { itemId: "6", item_name: "Insulin Glargine", itemCount: "1", salePrice: "265.00", total_price: "265.00" },
    ],
  },
  reportLines: {
    "1": [{ invId: "2001", type: "out", emp_name_inv: "Tuka Belal", supp_name_or_customer: "Sara Mahmoud", date_created: "2026-05-12", total_inv: "170.00" }],
    "2": [{ invId: "2002", type: "out", emp_name_inv: "Hassan Adel", supp_name_or_customer: "Omar Khaled", date_created: "2026-05-15", total_inv: "62.00" }],
    "3": [{ invId: "2003", type: "out", emp_name_inv: "Tuka Belal", supp_name_or_customer: "Hoda Ibrahim", date_created: "2026-05-21", total_inv: "300.00" }],
    "4": [{ invId: "1001", type: "in", emp_name_inv: "Tuka Belal", supp_name_or_customer: "Ibn Sina Pharma", date_created: "2026-05-11", total_inv: "1250.00" }],
  },
};

// A working copy, so adding and deleting behaves like the real thing for as
// long as the page stays open.
const db = JSON.parse(JSON.stringify(seed));

const nextId = (rows) =>
  String(rows.reduce((max, row) => Math.max(max, Number(row.id) || 0), 0) + 1);

const addRow = (rows, row) => {
  rows.push({ id: nextId(rows), ...row });
  return "True";
};

const deleteRow = (rows, id) => {
  const at = rows.findIndex((row) => String(row.id) === String(id));
  if (at >= 0) rows.splice(at, 1);
  return "True";
};

export function mockResponse(endpoint, body) {
  const payload = body || {};

  switch (endpoint) {
    case "pharmacy.php":
      return {
        comps: db.companies,
        store: db.stores,
        item: db.items,
        supplier: db.suppliers,
        customer: db.customers,
      };

    case "invoices.php":
      return {
        invoicesIn: db.invoicesIn,
        invoicesOut: db.invoicesOut,
        invoiceInMaxId: Number(nextId(db.invoicesIn)),
        invoiceOutMaxId: Number(nextId(db.invoicesOut)),
        reports: db.reports,
      };

    case "out.php":
      return "loggedOut";

    case "auth_log.php":
      return payload.username ? "loggedIn" : "fail";

    case "signUp.php":
      return "success";

    case "inserter.php":
      switch (payload.action) {
        case "insertCompany":
          return addRow(db.companies, {
            code: payload.companyCode,
            name: payload.companyName,
            address: payload.companyAddress,
            phone: payload.companyPhone,
            dateCreated: payload.companyDateCreated,
            otherDetails: payload.companyOtherDetails,
          });
        case "insertStore":
          return addRow(db.stores, {
            name: payload.storeName,
            address: payload.storeAddress,
            phone: payload.storePhone,
            otherDetails: payload.storeOtherDetails,
            storeManager: payload.storeStoreManager,
          });
        case "insertCustomer":
          return addRow(db.customers, {
            name: payload.customerName,
            gender: payload.customerGender,
            phone: payload.customerPhone,
            address: payload.customerAddress,
            startDate: payload.customerStartDate,
            birthDate: payload.customerBirthDate,
            otherDetails: payload.customerOtherDetails,
          });
        case "insertSupplier":
          return addRow(db.suppliers, {
            name: payload.supplierName,
            phone: payload.supplierPhone,
            ownerName: payload.supplierOwnerName,
            ownerPhone: payload.supplierOwnerPhone,
            managerName: payload.supplierManagerName,
            managerPhone: payload.supplierManagerPhone,
            address: payload.supplierAddress,
          });
        case "insertItem": {
          const company = db.companies.find((c) => String(c.id) === String(payload.companyId));
          const store = db.stores.find((s) => String(s.id) === String(payload.storeId));
          return addRow(db.items, {
            name: payload.itemName,
            code: payload.itemCode,
            category: payload.itemCategory,
            company_name: company ? company.name : "",
            store_name: store ? store.name : "",
            buyPrice: payload.itemBuyPrice,
            salePrice: payload.itemSalePrice,
            minimumQuantity: payload.itemMiniQuantity,
          });
        }
        default:
          return "fail";
      }

    case "deleter.php": {
      const id = payload.id;
      switch (payload.target) {
        case "company":
          return deleteRow(db.companies, id);
        case "customer":
          return deleteRow(db.customers, id);
        case "store":
          return deleteRow(db.stores, id);
        case "item":
          return deleteRow(db.items, id);
        case "supplier":
          return deleteRow(db.suppliers, id);
        case "invoiceIn":
          return deleteRow(db.invoicesIn, id);
        case "invoiceOut":
          return deleteRow(db.invoicesOut, id);
        default:
          return "fail";
      }
    }

    case "insertInvoice.php": {
      const total = String(payload.total ?? 0);
      if (payload.action === "in") {
        const supplier = db.suppliers.find((s) => String(s.id) === String(payload.selectedSupplierId));
        addRow(db.invoicesIn, {
          emp_name: "Tuka Belal",
          supp_name: supplier ? supplier.name : "",
          dateCreated: new Date().toISOString().slice(0, 10),
          total,
        });
      } else {
        const customer = db.customers.find((c) => String(c.id) === String(payload.selectedCustomerId));
        addRow(db.invoicesOut, {
          customer_name: customer ? customer.name : "",
          emp_name: "Tuka Belal",
          dateCreated: new Date().toISOString().slice(0, 10),
          price: total,
          discount: "0.00",
          total,
        });
      }
      return "True";
    }

    case "invoiceDataGetter.php":
      return payload.action === "in"
        ? db.invoiceInLines[payload.invoiceInId] || []
        : db.invoiceOutLines[payload.invoiceOutId] || [];

    case "reportDataGetter.php":
      return db.reportLines[payload.id] || [];

    default:
      return null;
  }
}
