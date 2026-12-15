// The demo's stand-in for the PHP API.
//
// These screens talk to a PHP API under /api/ct/, and that API is not part of
// this repository (see the README). On GitHub Pages there is nothing to answer
// those requests, so src/api/client.js falls back to the answers below. That is
// why the tables show rows instead of "No data available".
//
// The records come from src/api/sampleData.js. They are made up for the demo and
// nothing is saved: a record you add or delete here lives in memory until the
// page is reloaded.

import { seed } from "./sampleData";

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

const today = () => new Date().toISOString().slice(0, 10);
const money = (value) => Number(value || 0).toFixed(2);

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
          const company = db.companies.find(
            (c) => String(c.id) === String(payload.companyId)
          );
          const store = db.stores.find(
            (s) => String(s.id) === String(payload.storeId)
          );
          return addRow(db.items, {
            name: payload.itemName,
            code: payload.itemCode,
            category: payload.itemCategory,
            company_name: company ? company.name : "",
            store_name: store ? store.name : "",
            buyPrice: money(payload.itemBuyPrice),
            salePrice: money(payload.itemSalePrice),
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
      // The lines the create screens send are kept too, so a newly added invoice
      // opens with the same detail as the sample ones.
      const items =
        payload.itemForCreateInvOut || payload.itemForCreateInvIn || [];
      const total = items.reduce((sum, line) => sum + Number(line.total || 0), 0);

      if (payload.action === "in") {
        const id = nextId(db.invoicesIn);
        const supplier = db.suppliers.find(
          (s) => String(s.id) === String(payload.selectedSupplierId)
        );
        db.invoicesIn.push({
          id,
          emp_name: "Tuka Belal",
          supp_name: supplier ? supplier.name : "",
          dateCreated: today(),
          total: money(total),
        });
        db.invoiceInLines[id] = items.map((line) => ({
          itemId: String(line.id),
          item_name: line.name,
          itemCount: String(line.count),
          buyPrice: money(line.price),
          total_price: money(line.total),
        }));
      } else {
        const id = nextId(db.invoicesOut);
        const customer = db.customers.find(
          (c) => String(c.id) === String(payload.selectedCustomerId)
        );
        db.invoicesOut.push({
          id,
          customer_name: customer ? customer.name : "",
          emp_name: "Tuka Belal",
          dateCreated: today(),
          price: money(total),
          discount: "0.00",
          total: money(total),
        });
        db.invoiceOutLines[id] = items.map((line) => ({
          itemId: String(line.id),
          item_name: line.name,
          itemCount: String(line.count),
          salePrice: money(line.price),
          total_price: money(line.total),
        }));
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
