# Pharmacy Management System

Front end for a pharmacy management system, built with React and Vite. A pharmacist signs in and works through the whole pharmacy from one dashboard: items, inventory, companies, customers, suppliers, invoices in, invoices out, and reports.

## What is in it

- Login and sign up screens, with a show and hide password toggle
- Sidebar navigation between eight sections
- Tables and forms for items, inventory, companies, customers, suppliers and invoices
- Invoices in, invoices out, and a reports view
- Data loaded from a PHP API with `fetch`

## Built with

- React 19 with hooks (`useState`, `useEffect`)
- Vite 6
- React Router 7
- Font Awesome icons

## About the API

This repository is the front end only. It talks to a PHP backend under `/api/ct/`:

| Endpoint | Used for |
| --- | --- |
| `auth_log.php` | Login |
| `signUp.php` | New account |
| `pharmacy.php`, `invoices.php`, `out.php` | Loading lists |
| `inserter.php`, `deleter.php` | Adding and removing records |
| `insertInvoice.php`, `invoiceDataGetter.php` | Invoices |
| `reportDataGetter.php` | Reports |

The PHP side is not in this repository, so without that API running the lists will not load. The layout, navigation and forms are all here.

## Run the front end

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## What I would do next

- Split `src/Components/home.jsx`, which holds all eight sections in one component, into a component per section.
- Move the proxy setting out of `package.json` and into `vite.config.js`, where Vite actually reads it.
- Add loading and error states to each request.
