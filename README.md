Inventory Management System
A React-based inventory management dashboard built with Vite and Tailwind CSS. The project includes product management, invoice generation, invoice editing, and dashboard sales summaries using sample/mock data.
Features

## 📸 Project Screenshot
<img width="918" height="458" alt="image" src="/public/inventry.png"
  alt=" " />

<img
  src="public/inventry.png"
  alt=" "
  width="100%"
/>


Dashboard: View inventory and sales summary information, charts, and invoice records.
Products: View and manage the product catalogue, including product details, stock quantity, purchase price, and selling price.
Invoices: Create invoices from available products and view generated invoices.
Invoice list: Browse generated invoices from the invoice page and dashboard.
Edit invoices: Add products to an existing invoice, change existing item quantities/prices, remove items, and recalculate invoice totals.
Responsive interface: React UI styled with Tailwind CSS.
Routing: Dashboard, Products, and Invoice pages are handled with React Router.
> **Important:** This version uses frontend sample data and React state. It does not include a backend database or user authentication. Data changes may be lost when the page is refreshed. Do not use it for real business records until persistent storage, server-side validation, and appropriate access controls are implemented.
Tech stack
React
JavaScript (ES modules)
Vite
Tailwind CSS
React Router
Recharts
Lucide React
Requirements
Node.js 22.22.0 or newer (the installed React Router package declares this minimum)
npm (included with Node.js)
Git (optional, for cloning and pushing to GitHub)
Check your versions:
```bash
node --version
npm --version
```
Run locally
Clone the repository or download the ZIP and extract it.
Open a terminal in the project directory (the directory containing `package.json`).
Install dependencies:
```bash
   npm install
   ```
Start the development server:
```bash
   npm run dev
   ```
Open the local URL printed by Vite in your terminal (usually `http://localhost:5173`).
Available scripts
Command	Description
`npm run dev`	Start the local development server
`npm run build`	Create the production build in `dist/`
`npm run preview`	Preview the production build locally
`npm run lint`	Run ESLint checks
Before deploying, run:
```bash
npm install
npm run lint
npm run build
```
Resolve any errors reported by these commands before publishing.
Publish the project to GitHub
GitHub can host the source-code repository for this project. From the project directory:
```bash
git init
git add .
git commit -m "Initial inventory management system"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```
Create an empty repository on GitHub first and replace `YOUR-USERNAME` and `YOUR-REPOSITORY` with your own values. Do not commit `node_modules/`, build output, passwords, API keys, or private environment files. The included `.gitignore` excludes common generated files and local settings.
Deployment
Vercel (recommended for this Vite app)
Push the project to GitHub.
Sign in to Vercel and import the GitHub repository.
Keep the framework preset as Vite (or select Vite if it is not detected).
Set the build command to `npm run build`.
Set the output directory to `dist`.
Deploy.
The app uses `BrowserRouter`. Confirm that your hosting provider serves the app entry point for client-side routes such as `/products` and `/invoice`; otherwise directly refreshing those routes can return a 404. Configure an SPA rewrite if your provider requires one.
GitHub Pages
Pushing the code to GitHub does not automatically publish the running app. GitHub Pages can host a Vite build, but this project needs deployment configuration for the repository base path and client-side routing. Do not assume the default Vite build will work at a project URL such as `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`. Configure Vite's `base` for that repository and use an SPA-compatible routing/fallback strategy before enabling Pages.
Project structure
```text
Inventry-Management-System/
├── public/                 # Static public assets
├── src/
│   ├── assets/             # Images and other imported assets
│   ├── component/          # Reusable UI components, including InvoiceList
│   ├── context/            # Shared inventory and invoice state
│   ├── pages/              # Dashboard, Products, and Invoice pages
│   ├── App.jsx             # Routes and application layout
│   ├── index.css           # Global styles
│   └── main.jsx            # React application entry point
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```
Notes and limitations
The initial products and invoice records are demonstration data.
Current state is managed in the browser; a refresh can reset changes.
No backend API, database, authentication, or production data backup is configured.
Validate stock rules and invoice totals on a trusted backend before using this application commercially.
License
No license has been specified yet. Add a `LICENSE` file before allowing others to reuse or distribute this project.
