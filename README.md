# Paradise Nursery Shopping Application

A responsive online houseplant shop built with React, React Router, Redux Toolkit, and Vite.

## Features

- Landing page with Paradise Nursery branding and a Get Started button.
- About Us page describing the company.
- Plant catalogue with 18 houseplants in three categories.
- Add-to-cart buttons that disable after a product is added.
- Shared navigation bar with a live cart item count.
- Shopping cart with quantity controls, item removal, unit prices, line totals, and cart total.
- Checkout button with a "Coming Soon" message.
- Continue Shopping navigation.
- Redux Toolkit manages cart state.

## Requirements

- Node.js 18 or newer
- npm

## Run locally

1. Extract this project folder.
2. Open the folder in VS Code.
3. Open the integrated terminal in the project root.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL shown in the terminal (usually http://localhost:5173).

## Create a production build

```bash
npm run build
```

The production files will be generated in the `dist` folder.

## GitHub submission URLs

After creating a GitHub repository and pushing this project, replace `YOUR_USERNAME` and `YOUR_REPOSITORY` below with your actual GitHub details:

- Task 1 — README.md: `https://github.com/YOUR_USERNAME/YOUR_REPOSITORY/blob/main/README.md`
- Task 2 — AboutUs.jsx: `https://github.com/YOUR_USERNAME/YOUR_REPOSITORY/blob/main/src/components/AboutUs.jsx`
- Task 3 — App.css: `https://github.com/YOUR_USERNAME/YOUR_REPOSITORY/blob/main/src/App.css`
- Task 4 — App.jsx: `https://github.com/YOUR_USERNAME/YOUR_REPOSITORY/blob/main/src/App.jsx`
- Task 5 — CartSlice.jsx: `https://github.com/YOUR_USERNAME/YOUR_REPOSITORY/blob/main/src/redux/CartSlice.jsx`
- Task 6 — ProductList.jsx: `https://github.com/YOUR_USERNAME/YOUR_REPOSITORY/blob/main/src/components/ProductList.jsx`
- Task 7 — CartItem.jsx: `https://github.com/YOUR_USERNAME/YOUR_REPOSITORY/blob/main/src/components/CartItem.jsx`

## Project structure

```text
paradise-nursery/
├── index.html
├── package.json
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    ├── data/
    │   └── plants.js
    ├── redux/
    │   ├── CartSlice.jsx
    │   └── store.js
    └── components/
        ├── Navbar.jsx
        ├── Home.jsx
        ├── AboutUs.jsx
        ├── ProductList.jsx
        └── CartItem.jsx
```
