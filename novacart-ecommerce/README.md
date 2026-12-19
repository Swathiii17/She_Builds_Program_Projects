# NovaCart – E-Commerce Storefront

## Project Overview

NovaCart is a responsive e-commerce storefront developed using React. It allows users to browse products, search and filter items, view product details, and manage their shopping cart through a simple and user-friendly interface.

The application fetches product information from the Fake Store API and provides a smooth shopping experience across desktop, tablet and mobile devices.

## Live Demo

[**View NovaCart – E-Commerce Storefront**](https://swathiii17.github.io/She_Builds_Program_Projects/novacart-ecommerce/)

## Screenshots

### Desktop View

<img width="1350" height="685" alt="image" src="https://github.com/user-attachments/assets/6d70aaa1-22c3-41fc-a78e-30342afc58ee" />

<img width="1365" height="686" alt="image" src="https://github.com/user-attachments/assets/84b6238d-4c0e-49fa-9f99-a8f6dcb269b3" />

### Mobile View

<img width="480" height="643" alt="image" src="https://github.com/user-attachments/assets/3f59d33c-fd61-469a-8cc5-40e9d9279aa8" />

<img width="483" height="615" alt="image" src="https://github.com/user-attachments/assets/8bac7337-0f29-4645-af9e-3a9d7cee6891" />

## Features

- Display products dynamically fetched from the Fake Store API.
- Product cards with images, names, prices and ratings.
- View detailed product information.
- Add products to the shopping cart.
- Increase and decrease product quantities.
- Remove products from the cart.
- Display the live cart item count in the navigation bar.
- Calculate individual item totals and the grand total.
- Search products by title.
- Filter products by category.
- Sort products by price (low to high and high to low).
- Display loading indicators while fetching products.
- Handle API errors with user-friendly messages.
- Maintain cart data using LocalStorage.
- Display an empty cart message with a Continue Shopping option.
- Responsive design for mobile, tablet and desktop screens.
- Page navigation using React Router.
- Custom 404 page for invalid routes.

## Technologies Used

- React.js – Building reusable UI components.
- JavaScript (ES6+) – Application logic and functionality.
- HTML5 – Application structure.
- CSS3 – Styling and responsive layouts.
- React Hooks – Managing state and side effects using useState and useEffect.
- React Router DOM – Client-side routing and navigation.
- Context API – Sharing cart data across components.
- Fake Store API – Fetching product information.
- LocalStorage – Persisting cart information.
- Vite – Development server and build tool.
- Git and GitHub – Version control and project hosting.

## API Integration

The application uses the Fake Store API to retrieve product information.

**API Base URL:** https://fakestoreapi.com

**Endpoints:**

- `GET /products` – Fetch all products.
- `GET /products/:id` – Fetch individual product details.
- `GET /products/categories` – Fetch available product categories.
- `GET /products/category/:categoryName` – Fetch products by category.

## Project Structure

```text
novacart-ecommerce/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── pages/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/Swathiii17/She_Builds_Program_Projects.git
```

2. Navigate to the project directory:

```bash
cd novacart-ecommerce
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in the terminal to view the application.

## Responsive Design

NovaCart is designed to work across different screen sizes using responsive CSS layouts, Flexbox, Grid and media queries.

## Future Enhancements

- Wishlist functionality.
- Checkout form and order summary.
- Pagination for product listings.
- Dark mode.
- Improved product recommendations.
- Additional product filters.

## Project Information

**Project Name:** NovaCart – E-Commerce Storefront

**Developer:** Swathika P

**Program:** HCL She Builds Program

**Project Type:** Individual React Milestone Project

**Checkpoint:** After Completing React
