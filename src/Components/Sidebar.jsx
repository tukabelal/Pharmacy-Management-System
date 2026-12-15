import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBoxesStacked,
  faBuilding,
  faChartColumn,
  faFileInvoice,
  faFileInvoiceDollar,
  faPills,
  faTruck,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";
import "./sidebar.css";

const links = [
  { section: "items", label: "Items", icon: faPills },
  { section: "inventory", label: "Inventory", icon: faBoxesStacked },
  { section: "companies", label: "Companies", icon: faBuilding },
  { section: "customers", label: "Customers", icon: faUsers },
  { section: "suppliers", label: "Suppliers", icon: faTruck },
  { section: "InvoiceIn", label: "Invoices In", icon: faFileInvoiceDollar },
  { section: "InvoiceOut", label: "Invoices Out", icon: faFileInvoice },
  { section: "Reports", label: "Reports", icon: faChartColumn },
];

const Sidebar = ({ activeSection, setActiveSection }) => {
  return (
    <nav className="sidebar" aria-label="Sections">
      <div className="brand">
        <div className="brand-mark">
          <FontAwesomeIcon icon={faPills} />
        </div>
        <div className="brand-text">
          <span className="brand-name">Pharmacy</span>
          <span className="brand-sub">Tanta · Main branch</span>
        </div>
      </div>

      <div className="nav">
        {links.map((link) => (
          <button
            key={link.section}
            type="button"
            className={
              activeSection === link.section ? "nav-item is-active" : "nav-item"
            }
            onClick={() => setActiveSection(link.section)}
            aria-current={activeSection === link.section ? "page" : undefined}
          >
            <FontAwesomeIcon icon={link.icon} />
            {link.label}
          </button>
        ))}
      </div>

      <div className="nav-foot">Demo build · sample data</div>
    </nav>
  );
};

export default Sidebar;
