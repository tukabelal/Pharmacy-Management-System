# Pharmacy Management System

**[Live demo: tukabelal.github.io/Pharmacy-Management-System](https://tukabelal.github.io/Pharmacy-Management-System/)**

![The Items screen: a table of pharmacy items with ID, name, code, category, company, store, buy and sell price](docs/screenshot.png)

Front end for a pharmacy management system, built with React and Vite. A pharmacist signs in and works through the whole pharmacy from one dashboard: items, inventory, companies, customers, suppliers, invoices in, invoices out, and reports.

## The demo runs on sample data

The screens talk to a PHP API under `/api/ct/`, and that API is not in this repository. On the live demo there is nothing at the other end of those requests, so the app falls back to the sample records in `src/api/mockApi.js`: a few companies, stores, items, suppliers, customers and invoices. That is why the tables have rows in the demo instead of "No data available".

The records are made up. They are not real patients, suppliers or stock, and nothing is saved: add or delete something in the demo and it lasts until you reload the page. Signing in works the same way, so any username and password gets you to the dashboard.

With the API running locally, the fallback never fires and every request goes to PHP.

## What is in it

- Login and sign up screens, with a show and hide password toggle
- Sidebar navigation between eight sections
- Tables and forms for items, inventory, companies, customers, suppliers and invoices
- Invoices in, invoices out, and a reports view with a per-invoice breakdown
- Search over the table you are looking at
- Data loaded from a PHP API with `fetch`

## Built with

- React 19 with hooks (`useState`, `useEffect`)
- Vite 6
- React Router 7
- Font Awesome icons

## How it is put together

| File | What is in it |
| --- | --- |
| `src/Components/home.jsx` | The dashboard: the state, the handlers, and which section is showing |
| `src/Components/sections/` | One component per screen: Items, Inventory, Companies, Customers, Suppliers, Invoices In, Invoices Out, Create Invoice In, Create Invoice Out, Reports |
| `src/api/client.js` | Every request goes through here, with the fallback to sample data |
| `src/api/mockApi.js` | The sample records and the answers the demo uses |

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
