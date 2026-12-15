# Pharmacy Management System

**[Live demo: tukabelal.github.io/Pharmacy-Management-System](https://tukabelal.github.io/Pharmacy-Management-System/)**

![The dashboard: four summary cards, recent sales and purchases by supplier](docs/screenshot.png)

Front end for a pharmacy management system, built with React and Vite. A pharmacist signs in and works through the whole pharmacy from one dashboard: items, inventory, companies, customers, suppliers, invoices in, invoices out, and reports.

## The demo runs on sample data

The screens talk to a PHP API under `/api/ct/`, and that API is not in this repository. On the live demo there is nothing at the other end of those requests, so the app falls back to the records in `src/api/sampleData.js`: one fictional pharmacy in Tanta, with 30 medicines, 10 manufacturers, 3 stores, 5 distributors, 10 customers, 10 purchase invoices, 14 sales invoices and 6 saved reports. That is why the tables have rows in the demo instead of "No data available".

The records are made up. They are not real patients, suppliers or stock, and nothing is saved: add or delete something in the demo and it lasts until you reload the page. Signing in works the same way, so any username and password gets you to the dashboard. The dashboard itself carries a "Sample data" label.

What is realistic is the arithmetic. Every invoice line is priced from the item it points at, so a line total is quantity times the item's buy or sale price, the invoice total is the sum of its lines, a discount is subtracted from the price to give the total, and each report points at a real invoice with the same date and total. Prices are in Egyptian pounds, at levels you would see on a pharmacy shelf rather than round numbers.

With the API running locally, the fallback never fires and every request goes to PHP.

## What is in it

- Login and sign up screens, with a show and hide password toggle
- A dashboard: items, customers and suppliers at a glance, the latest sales invoices, purchases by supplier, and shortcuts to the two invoice screens
- Sidebar navigation between the eight sections
- Tables for items, inventory, companies, customers, suppliers, invoices in, invoices out and reports, each with its own column set and a search over the list you are on
- An invoice opens in a dialog showing its lines, prices and totals
- Add and delete for every list, and two create-invoice screens that build an invoice line by line
- One accent colour, one type scale and one set of surfaces across every screen, with a layout that holds up on a phone
- Data loaded from a PHP API with `fetch`

## Built with

- React 19 with hooks (`useState`, `useEffect`)
- Vite 6
- React Router 7
- Font Awesome icons

## How it is put together

| File | What is in it |
| --- | --- |
| `src/Components/home.jsx` | The dashboard: the state, the handlers, the overview numbers, and which section is showing |
| `src/Components/sections/` | One component per screen: Items, Inventory, Companies, Customers, Suppliers, Invoices In, Invoices Out, Create Invoice In, Create Invoice Out, Reports |
| `src/Components/DataTable.jsx` | The table every list screen uses: columns, the row checkbox, empty states |
| `src/Components/Modal.jsx` | The dialog the add forms and the invoice details open in |
| `src/api/client.js` | Every request goes through here, with the fallback to sample data |
| `src/api/mockApi.js` | The stand-in for the API: answers each endpoint from the sample records, and holds add and delete in memory |
| `src/api/sampleData.js` | The sample records themselves |
| `src/index.css` | The design tokens (colour, spacing, type, radius) and the shared pieces: buttons, cards, tables, forms, dialogs |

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

The PHP side and the database schema are not in this repository.

## Run the front end

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## Build

```bash
npm run build
```

The build targets the demo address, so `base` is `/Pharmacy-Management-System/` in `vite.config.js`. The `gh-pages` branch holds the built `dist` folder, and the `postbuild` step copies `index.html` to `404.html` so a refresh on `/login` still loads the app.

## What I would do next

- Add loading and error states to each request.
- Move the form handlers off `document.getElementById` and onto state, so the inputs are controlled the way the rest of the app is.
- Put the PHP API and a SQL schema in the repository, so it runs against real data instead of sample data.
