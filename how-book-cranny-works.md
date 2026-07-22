# How Book & Cranny Works

## 1. Overview

Book & Cranny is a static bookstore storefront built with HTML, CSS, and browser-side JavaScript. It is designed to run on GitHub Pages, Visual Studio Code Live Server, or any basic static web server.

The current project is a functional front-end prototype. Visitors can browse books, search and filter products, add items to a cart, complete a simulated checkout, and view an order summary. The project does not currently connect to a production database, authentication provider, payment processor, email service, or fulfillment system.

## 2. Running the website

### Visual Studio Code Live Server

1. Open the `Book-Cranny-main` folder in Visual Studio Code.
2. Open `index.html`.
3. Select **Go Live** or **Open with Live Server**.
4. Use the URL shown by Live Server, such as `http://127.0.0.1:5500/`.

### Python static server

From the project directory, run:

```powershell
python -m http.server 8000
```

Then visit `http://127.0.0.1:8000/`.

Opening an HTML file directly with a `file://` URL may work for basic pages, but a local web server gives behavior closer to GitHub Pages.

## 3. Page map

| Page | Purpose |
|---|---|
| `index.html` | Homepage, featured books, category links, benefits, and newsletter demonstration |
| `books.html` | Overview of Education, Novels, and Children's categories |
| `education.html` | Education product catalog |
| `novel.html` | Novel product catalog |
| `children.html` | Children's product catalog |
| `about-us.html` | Brand story, testimonials, contact details, and newsletter demonstration |
| `addtocart.html` | Shopping cart, quantities, totals, and checkout entry point |
| `checkout.html` | Shipping and payment form with final order calculation |
| `complete-purchase.html` | Summary of the latest completed order |
| `login.html` | Demonstration login validation |
| `signin.html` | Demonstration account creation form |
| `submit.html` | Displays submitted sign-up values from URL query parameters |

## 4. Browsing and finding books

The homepage links visitors to the category overview and individual collections. Product information is currently written directly into the category HTML tables.

Search behavior depends on the page:

- The homepage search sends the visitor to `books.html?search=<query>`.
- `books.html` reads that query parameter and filters the category cards.
- The category pages filter their product table by title and description.
- Category pages also support sorting by title or price and filtering by price range.

Search, sorting, and filtering happen entirely in the browser. No search request is sent to a server.

## 5. Shopping cart behavior

When a visitor adds a product, the category page creates or updates an item in the `cart` entry in `localStorage`.

Each cart item follows this shape:

```json
{
  "title": "Instructional Design For Dummies (Paperback)",
  "price": 1497,
  "isbn": "9781394211586",
  "image": "img/education1.webp",
  "quantity": 1
}
```

Cart rules:

- ISBN identifies matching products.
- Adding an existing ISBN increases its quantity instead of creating another row.
- Quantity must be between 1 and 10.
- Cart state remains available after refresh because it is stored in the browser.
- Cart state is specific to the browser profile and website origin.
- Clearing browser storage removes the cart.

The shared `js/site.js` script reads the cart and displays the total quantity in the navigation badge.

## 6. Pricing and shipping

The cart and checkout use the same shipping policy:

- Shipping is free when the subtotal is at least `₱799.00`.
- Shipping costs `₱50.00` when the subtotal is below `₱799.00`.
- Total equals subtotal plus shipping.

These values are currently defined in JavaScript. If the policy changes, update both `js/pages/addtocart.js` and `js/pages/checkout.js`, or centralize the values in a future shared configuration module.

## 7. Checkout and order completion

The checkout page reads the latest cart from `localStorage`, renders each line item, and lets the visitor adjust or remove items.

The visitor must provide:

- Name
- Address
- Email address
- Payment method

Submitting a valid checkout creates a `lastOrder` value in `localStorage`:

```json
{
  "items": [],
  "subtotal": 1497,
  "shipping": 0,
  "total": 1497,
  "shippingInfo": {
    "name": "Example Customer",
    "address": "Example Address",
    "email": "customer@example.com",
    "payment": "Cash on Delivery"
  }
}
```

After saving the order, checkout removes the `cart` entry and navigates to `complete-purchase.html`. The confirmation page reads `lastOrder` and displays its items, totals, and shipping information.

This process is a local simulation. It does not charge the customer, reserve inventory, send an email, or create a server-side order.

## 8. Login and account creation

### Login

`login.html` validates that:

- The email resembles a valid email address.
- The password contains at least eight characters.

After a successful demonstration login, the email is saved as `bookCrannyUser` in `sessionStorage` and the visitor is returned to the homepage.

There is no server-side password verification. The forgot-password and social-login controls currently show demonstration messages only.

### Sign-up

`signin.html` provides front-end validation, password-strength feedback, country handling, profile filename display, and terms acceptance. The form submits with the `GET` method to `submit.html`, which reads the submitted values from the URL and displays them.

The password is not displayed on the confirmation page, but a production system must never send account information through URL query parameters. Real registration requires HTTPS, server-side validation, password hashing, secure sessions, CSRF protection, and a database.

## 9. Shared interface behavior

`js/site.js` runs on every page that includes the shared navigation. It provides:

- Responsive mobile navigation toggle
- Current-page navigation highlighting
- Cart quantity badge
- Accessible cart label
- Automatic current year in footer elements

`css/design-system.css` supplies the common color system, typography, spacing, buttons, navigation, cards, forms, responsive rules, and footer treatment. Each page also loads one page-specific stylesheet from `css/`.

## 10. Project structure

```text
Book-Cranny-main/
├── *.html                 Website pages
├── css/
│   ├── design-system.css  Shared visual system
│   └── *.css              Page-specific styles
├── js/
│   ├── site.js            Shared browser behavior
│   └── pages/             Page-specific behavior
├── img/                   Local images and icons
├── README.md
├── how-book-cranny-works.md
├── planning.md
└── system-architecture.md
```

## 11. Common maintenance tasks

### Add a book

1. Add the cover image to `img/`.
2. Add a product row to the appropriate category HTML table.
3. Pass the correct title, numeric price, ISBN, image path, and quantity to `addToCart`.
4. Test search, sorting, price filtering, add-to-cart, cart totals, and checkout.

Because products are duplicated across HTML and JavaScript event attributes, carefully verify the displayed information and the values passed to the cart. Moving the catalog into one shared data file is a planned improvement.

### Change shared branding

- Edit colors, typography, spacing, navigation, and shared components in `css/design-system.css`.
- Edit page-specific layouts in the corresponding stylesheet under `css/`.
- Replace shared image assets in `img/` while preserving filenames, or update all references.

### Change cart or checkout behavior

- Cart rendering and cart actions: `js/pages/addtocart.js`
- Checkout calculation and order creation: `js/pages/checkout.js`
- Order confirmation rendering: `js/pages/complete-purchase.js`
- Shared navigation badge: `js/site.js`

## 12. Current limitations

- No database or catalog API
- No real user accounts or authorization
- No real payment processing
- No inventory management
- No order history beyond the latest browser-stored order
- No server-side validation
- No email or notification delivery
- Product and behavior logic is duplicated across three category scripts
- Browser storage is not appropriate for sensitive or authoritative business data

See `planning.md` for the recommended roadmap and `system-architecture.md` for technical component and data-flow details.
