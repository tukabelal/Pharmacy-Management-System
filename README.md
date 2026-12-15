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
- Data loaded from a PHP API with `fetch`, cached and refreshed through TanStack Query

## Built with

- React 19 with hooks (`useState`, `useMemo`, `useEffect`)
- TanStack Query 5 for every read and every write
- Vite 6
- React Router 7
- Font Awesome icons

## How it is put together

| File | What is in it |
| --- | --- |
| `src/Components/home.jsx` | The shell: sidebar, search, sign out, the dashboard overview, and which section is showing |
| `src/Components/sections/` | One component per screen: Items, Inventory, Companies, Customers, Suppliers, Invoices In, Invoices Out, Create Invoice In, Create Invoice Out, Reports. Each one owns its query, its mutations and its form |
| `src/Components/DataTable.jsx` | The table every list screen uses: columns, the row checkbox, loading and error rows, empty states |
| `src/Components/Modal.jsx` | The dialog the add forms and the invoice details open in |
| `src/hooks/usePharmacy.js` | The reads: the five record lists, both invoice lists, one invoice's lines, one report's lines |
| `src/hooks/usePharmacyMutations.js` | The writes: add a record, delete a selection, save an invoice, sign out |
| `src/api/queryClient.js` | The one query cache, and its defaults |
| `src/api/queryKeys.js` | Every cache key, in one place |
| `src/api/client.js` | Every request goes through here, with the fallback to sample data and the session check |
| `src/api/mockApi.js` | The stand-in for the API: answers each endpoint from the sample records, and holds add and delete in memory |
| `src/api/sampleData.js` | The sample records themselves |
| `src/lib/filter.js` | The one function the search box uses |
| `src/index.css` | The design tokens (colour, spacing, type, radius) and the shared pieces: buttons, cards, tables, forms, dialogs |

## How the data layer works

Every read is a `useQuery` and every write is a `useMutation`. The screens never fetch inside `useEffect` and never keep a second copy of a list in state.

- `usePharmacyQuery()` reads `pharmacy.php` once and hands back companies, stores, items, suppliers and customers. The dashboard and the five record screens all read that same cache entry, so moving between them costs no request.
- `useInvoicesQuery()` does the same for `invoices.php`: invoices in, invoices out, the next free id for each, and the reports.
- `useInvoiceLines(direction, id)` and `useReportLines(id)` only run once a dialog has an id to ask about, which is what `enabled` is for.
- `useInsertRecord(type)`, `useDeleteRecords()` and `useCreateInvoice()` are the writes. Each one invalidates the key it changed, and that invalidation is what puts the new row on screen. There is no reload function to forget to call.

`src/api/queryKeys.js` holds the keys so an invalidation cannot miss a list because of a typo, and every list screen renders the query's `isPending` and `error` states inside its table, so a slow or failing request never looks like an empty table.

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

- Put the PHP API and a SQL schema in the repository, so it runs against real data instead of sample data.
- Split the bundle so the dashboard does not carry the invoice screens, which is the only thing keeping the first load over 100 kB gzipped.
- Add a test for the invoice totals, since that arithmetic is the part a pharmacist would notice going wrong.
