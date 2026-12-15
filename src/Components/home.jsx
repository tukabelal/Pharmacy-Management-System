import React, { useEffect, useMemo, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faFileInvoice,
  faFileInvoiceDollar,
  faMagnifyingGlass,
  faPills,
  faChartColumn,
  faRightFromBracket,
} from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
import "./home.css";
import Sidebar from "./Sidebar";
import DataTable from "./DataTable";
import { SESSION_EXPIRED_EVENT } from "../api/client";
import { useInvoicesQuery, usePharmacyQuery } from "../hooks/usePharmacy";
import { useLogout } from "../hooks/usePharmacyMutations";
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

const money = (value) =>
  Number(value || 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const recentColumns = [
  { key: "id", label: "Invoice", className: "strong" },
  { key: "customer_name", label: "Customer" },
  { key: "dateCreated", label: "Date", className: "muted" },
  { key: "total", label: "Total (EGP)", align: "right", className: "strong" },
];

function Home() {
  const navigate = useNavigate();

  // The two reads the whole shell needs. Every screen below reads the same
  // cache entries, so moving between them does not send the request again.
  const pharmacy = usePharmacyQuery();
  const invoices = useInvoicesQuery();
  const logout = useLogout();

  const [activeSection, setActiveSection] = useState(null);
  // One search per list, so switching screens does not carry a filter across.
  const [searchBySection, setSearchBySection] = useState({});

  const search = searchBySection[activeSection] ?? "";
  const setSearch = (value) =>
    setSearchBySection((current) => ({ ...current, [activeSection]: value }));

  // A "loggedOut" answer from any data request means the session is over.
  useEffect(() => {
    const handleExpired = () => navigate("/login");
    window.addEventListener(SESSION_EXPIRED_EVENT, handleExpired);
    return () =>
      window.removeEventListener(SESSION_EXPIRED_EVENT, handleExpired);
  }, [navigate]);

  const handleSignOut = () => {
    logout.mutate(undefined, {
      onSettled: () => navigate("/login"),
    });
  };

  const companies = pharmacy.data?.companies ?? [];
  const stores = pharmacy.data?.stores ?? [];
  const items = pharmacy.data?.items ?? [];
  const suppliers = pharmacy.data?.suppliers ?? [];
  const customers = pharmacy.data?.customers ?? [];
  const invoicesOut = invoices.data?.invoicesOut ?? [];

  const dashboardLoading = pharmacy.isPending || invoices.isPending;
  const dashboardError = pharmacy.error || invoices.error;

  // Numbers for the overview, all worked out from the same records the tables show.
  const overview = useMemo(() => {
    const invoicesIn = invoices.data?.invoicesIn ?? [];
    const invoicesOut = invoices.data?.invoicesOut ?? [];
    const items = pharmacy.data?.items ?? [];

    const salesTotal = invoicesOut.reduce(
      (sum, invoice) => sum + Number(invoice.total || 0),
      0
    );
    const purchasesTotal = invoicesIn.reduce(
      (sum, invoice) => sum + Number(invoice.total || 0),
      0
    );
    const bySupplier = new Map();
    invoicesIn.forEach((invoice) => {
      bySupplier.set(
        invoice.supp_name,
        (bySupplier.get(invoice.supp_name) || 0) + Number(invoice.total || 0)
      );
    });
    const supplierTotals = [...bySupplier.entries()]
      .map(([name, total]) => ({ name, total }))
      .sort((a, b) => b.total - a.total);
    const recent = [...invoicesOut]
      .sort((a, b) => (a.dateCreated < b.dateCreated ? 1 : -1))
      .slice(0, 6);
    const categories = new Set(items.map((row) => row.category));

    return {
      salesTotal,
      purchasesTotal,
      supplierTotals,
      recent,
      categories: categories.size,
      topSupplier: supplierTotals[0]?.total || 1,
    };
  }, [invoices.data, pharmacy.data]);

  return (
    <div className="app">
      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
      <div className="main">
        <div className="topbar">
          <div className="search-field">
            <FontAwesomeIcon icon={faMagnifyingGlass} />
            <input
              type="text"
              placeholder="Search the list you are viewing"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search the list you are viewing"
            />
          </div>
          <div className="topbar-right">
            <div className="user-chip">
              <div className="user-chip-text">
                <span className="user-chip-name">Pharmacist</span>
                <span className="user-chip-role">On duty</span>
              </div>
              <button
                type="button"
                className="avatar"
                onClick={handleSignOut}
                title="Sign out"
                aria-label="Sign out"
                disabled={logout.isPending}
              >
                <FontAwesomeIcon icon={faRightFromBracket} />
              </button>
            </div>
          </div>
        </div>

        <div className="content">
          {!activeSection && (
            <div className="page">
              <div className="page-head">
                <div>
                  <h1 className="page-title">
                    Welcome to this pharmacy management system
                  </h1>
                  <p className="page-sub">
                    Choose what you need from the dashboard.
                  </p>
                </div>
                <span className="badge badge-warn">Sample data</span>
              </div>

              {dashboardError ? (
                <div className="card">
                  <p className="table-state">
                    <span>{dashboardError.message}</span>
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => {
                        pharmacy.refetch();
                        invoices.refetch();
                      }}
                    >
                      Try again
                    </button>
                  </p>
                </div>
              ) : dashboardLoading ? (
                <div className="card">
                  <p className="table-state">
                    <span className="spinner" aria-hidden="true" />
                    <span>Loading the dashboard…</span>
                  </p>
                </div>
              ) : (
                <>
                  <div className="kpi-grid">
                    <div className="card kpi">
                      <div className="kpi-label">Items in catalogue</div>
                      <div className="kpi-value">{items.length}</div>
                      <div className="kpi-foot">
                        {overview.categories} categories · {stores.length} stores
                      </div>
                    </div>
                    <div className="card kpi">
                      <div className="kpi-label">Customers</div>
                      <div className="kpi-value">{customers.length}</div>
                      <div className="kpi-foot">
                        {
                          customers.filter(
                            (c) => c.otherDetails && c.otherDetails !== "—"
                          ).length
                        }{" "}
                        with a note on file
                      </div>
                    </div>
                    <div className="card kpi">
                      <div className="kpi-label">Suppliers</div>
                      <div className="kpi-value">{suppliers.length}</div>
                      <div className="kpi-foot">
                        {companies.length} companies stocked
                      </div>
                    </div>
                    <div className="card kpi">
                      <div className="kpi-label">Sales invoiced</div>
                      <div className="kpi-value">
                        {money(overview.salesTotal)}
                        <small>EGP</small>
                      </div>
                      <div className="kpi-foot">
                        {invoicesOut.length} invoices out ·{" "}
                        {money(overview.purchasesTotal)} EGP bought in
                      </div>
                    </div>
                  </div>

                  <div className="dash-grid">
                    <div className="card">
                      <div className="card-head">
                        <div>
                          <h2 className="card-title">Recent sales</h2>
                          <p className="card-sub">
                            The last invoices handed to a customer
                          </p>
                        </div>
                        <button
                          type="button"
                          className="btn btn-sm"
                          onClick={() => setActiveSection("InvoiceOut")}
                        >
                          All invoices
                          <FontAwesomeIcon icon={faArrowRight} />
                        </button>
                      </div>
                      <DataTable
                        columns={recentColumns}
                        rows={overview.recent}
                        emptyLabel="No invoices yet."
                      />
                    </div>

                    <div className="dash-col">
                      <div className="card">
                        <div className="card-head">
                          <div>
                            <h2 className="card-title">Purchases by supplier</h2>
                            <p className="card-sub">Invoices in, all dates</p>
                          </div>
                        </div>
                        {overview.supplierTotals.map((supplier) => (
                          <div className="bar-row" key={supplier.name}>
                            <div className="bar-head">
                              <span>{supplier.name}</span>
                              <strong>{money(supplier.total)} EGP</strong>
                            </div>
                            <div className="bar-track">
                              <div
                                className="bar-fill"
                                style={{
                                  width: `${Math.round(
                                    (supplier.total / overview.topSupplier) * 100
                                  )}%`,
                                }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="card">
                        <div className="card-head">
                          <h2 className="card-title">Quick actions</h2>
                        </div>
                        <div className="quick-grid">
                          <button
                            type="button"
                            className="quick-btn"
                            onClick={() => setActiveSection("createInvoiceOut")}
                          >
                            <FontAwesomeIcon icon={faFileInvoice} />
                            New invoice out
                          </button>
                          <button
                            type="button"
                            className="quick-btn"
                            onClick={() => setActiveSection("createInvoiceIn")}
                          >
                            <FontAwesomeIcon icon={faFileInvoiceDollar} />
                            New invoice in
                          </button>
                          <button
                            type="button"
                            className="quick-btn"
                            onClick={() => setActiveSection("items")}
                          >
                            <FontAwesomeIcon icon={faPills} />
                            Item list
                          </button>
                          <button
                            type="button"
                            className="quick-btn"
                            onClick={() => setActiveSection("Reports")}
                          >
                            <FontAwesomeIcon icon={faChartColumn} />
                            Reports
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {activeSection === "companies" && <Companies search={search} />}

          {activeSection === "customers" && <Customers search={search} />}

          {activeSection === "inventory" && <Inventory search={search} />}

          {activeSection === "items" && <Items search={search} />}

          {activeSection === "suppliers" && <Suppliers search={search} />}

          {activeSection === "InvoiceIn" && (
            <InvoicesIn search={search} setActiveSection={setActiveSection} />
          )}

          {activeSection === "InvoiceOut" && (
            <InvoicesOut search={search} setActiveSection={setActiveSection} />
          )}

          {activeSection === "createInvoiceOut" && <CreateInvoiceOut />}

          {activeSection === "createInvoiceIn" && <CreateInvoiceIn />}

          {activeSection === "Reports" && <Reports search={search} />}
        </div>
      </div>
    </div>
  );
}

export default Home;
