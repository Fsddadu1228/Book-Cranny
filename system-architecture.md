# Book & Cranny System Architecture

## 1. Architecture summary

Book & Cranny currently uses a static, client-side architecture. The browser loads HTML, CSS, JavaScript, images, fonts, and icons. All interactive behavior runs locally in the browser. There is no application server, database, or internal API.

```mermaid
flowchart TD
    U["Visitor"] --> B["Web browser"]
    B --> H["HTML pages"]
    B --> C["Shared and page CSS"]
    B --> J["Shared and page JavaScript"]
    B --> I["Local image assets"]
    B --> X["External font and icon CDNs"]
    J <--> L["localStorage: cart and lastOrder"]
    J <--> S["sessionStorage: demonstration login email"]
```

## 2. Runtime components

| Component | Location | Responsibility |
|---|---|---|
| Page documents | Root `*.html` files | Content, navigation markup, product tables, and forms |
| Shared design system | `css/design-system.css` | Brand tokens, shared components, navigation, footer, and responsive behavior |
| Page styles | `css/*.css` | Layout and component rules specific to each page type |
| Shared controller | `js/site.js` | Mobile menu, active navigation, cart badge, accessible cart label, footer year |
| Page controllers | `js/pages/*.js` | Search, sorting, catalog actions, cart, checkout, forms, and confirmations |
| Local assets | `img/` | Logos, book covers, social icons, and service illustrations |
| Browser persistence | Web Storage APIs | Temporary client-side cart, latest order, and demonstration session state |
| External presentation dependencies | Google Fonts and Font Awesome CDN | Web fonts and icons |

## 3. Page and controller mapping

| Page | Page stylesheet | Page controller |
|---|---|---|
| `index.html` | `css/home.css` | `js/pages/index.js` |
| `books.html` | `css/catalog.css` | `js/pages/books.js` |
| `education.html` | `css/products.css` | `js/pages/education.js` |
| `novel.html` | `css/products.css` | `js/pages/novel.js` |
| `children.html` | `css/products.css` | `js/pages/children.js` |
| `about-us.html` | `css/about.css` | `js/pages/about-us.js` |
| `addtocart.html` | `css/cart.css` | `js/pages/addtocart.js` |
| `checkout.html` | `css/checkout.css` | `js/pages/checkout.js` |
| `complete-purchase.html` | `css/confirmation.css` | `js/pages/complete-purchase.js` |
| `login.html` | `css/login.css` | `js/pages/login.js` |
| `signin.html` | `css/signup.css` | `js/pages/signin.js` |
| `submit.html` | `css/confirmation.css` | `js/pages/submit.js` |

Every page also loads `css/design-system.css`. Pages with site-wide navigation load `js/site.js` after their page controller.

## 4. Routing model

Routing uses standard links and full HTML page loads. There is no client-side router.

Important transitions:

```text
index.html
  └─> books.html
       ├─> education.html
       ├─> novel.html
       └─> children.html

category page
  └─> addtocart.html
       └─> checkout.html
            └─> complete-purchase.html

login.html ─> index.html
signin.html ─> submit.html
```

Search can add a `search` query parameter when navigating from the homepage to `books.html`. Sign-up uses URL query parameters to display demonstration account values on `submit.html`.

## 5. Data model

### Product

Products are currently embedded in category HTML. Cart entries use:

```ts
type CartItem = {
  title: string;
  price: number;
  isbn: string;
  image: string;
  quantity: number; // 1 through 10
};
```

### Cart storage

Key: `localStorage.cart`

Value: JSON-encoded `CartItem[]`

Behavior:

- Missing or malformed data falls back to an empty cart.
- A malformed cart value is removed.
- Matching ISBN values are merged.
- The browser is currently authoritative for quantities and prices.

### Completed order storage

Key: `localStorage.lastOrder`

```ts
type LastOrder = {
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  shippingInfo: {
    name: string;
    address: string;
    email: string;
    payment: string;
  };
};
```

Checkout writes `lastOrder`, removes `cart`, and redirects to the confirmation page.

### Demonstration login storage

Key: `sessionStorage.bookCrannyUser`

Value: the validated email string from `login.html`

This value lasts for the browser tab session. It is not an authentication token and does not grant protected access.

## 6. Catalog flow

```mermaid
sequenceDiagram
    participant V as Visitor
    participant P as Category page
    participant JS as Category JavaScript
    participant LS as localStorage

    V->>P: Search, sort, or filter
    P->>JS: Control event
    JS->>P: Reorder or hide product rows
    V->>P: Select quantity and Add
    P->>JS: Product fields and quantity
    JS->>LS: Read cart
    JS->>JS: Validate 1-10 and merge ISBN
    JS->>LS: Save cart JSON
    JS->>P: Show toast and update badge
```

Education, Novel, and Children's controllers currently contain similar copies of this logic. A shared catalog module is the primary refactoring target.

## 7. Checkout flow

```mermaid
sequenceDiagram
    participant V as Visitor
    participant C as Cart page
    participant L as localStorage
    participant K as Checkout page
    participant O as Confirmation page

    V->>C: Open cart
    C->>L: Read cart
    C->>C: Calculate subtotal and shipping
    V->>C: Proceed to checkout
    C->>K: Navigate
    K->>L: Read and render cart
    V->>K: Submit shipping and payment choice
    K->>K: Recalculate totals
    K->>L: Save lastOrder
    K->>L: Remove cart
    K->>O: Navigate
    O->>L: Read lastOrder
    O->>V: Display order summary
```

Business rules:

- Maximum quantity per item: 10
- Free-shipping threshold: `₱799`
- Shipping fee below threshold: `₱50`

These rules are enforced only in client-side JavaScript and must be enforced again by a future backend.

## 8. Shared page lifecycle

When the DOM is ready, `js/site.js`:

1. Finds the shared navigation.
2. Creates the mobile menu button if navigation exists.
3. Adds the active state to the current section.
4. Parses `localStorage.cart` safely.
5. Calculates total cart quantity.
6. Adds or removes the cart badge.
7. Updates footer year placeholders.

Each page controller runs its own setup either immediately at the bottom of the page or on `DOMContentLoaded`.

## 9. Styling architecture

The styling cascade is intentional:

1. External fonts and icon CSS
2. Page-specific stylesheet
3. `css/design-system.css`

Loading the design system last allows shared consistency and responsive corrections to override older page-specific foundations. When changing selectors, verify cascade order and specificity across all affected pages.

## 10. Trust and security boundaries

The current architecture has one execution boundary: the visitor's browser.

Consequences:

- Product prices can be changed through developer tools.
- Cart and order data can be changed or deleted by the visitor.
- `lastOrder` is not an authoritative receipt.
- The login screen does not authenticate against an account store.
- Sign-up data in query parameters may appear in browser history.
- No page should collect real payment credentials in the current architecture.
- Browser storage must not be treated as secure storage for personal or financial data.

The project is appropriate as a front-end demonstration. Production commerce requires a trusted server boundary.

## 11. Deployment architecture

### Current deployment

```mermaid
flowchart LR
    G["GitHub repository"] --> P["GitHub Pages static hosting"]
    P --> B["Visitor browser"]
    B --> W["Browser Web Storage"]
    B --> D["Font and icon CDNs"]
```

GitHub Pages serves files exactly as committed. Paths and filename casing must therefore remain correct. No PHP or server-side code is executed.

### Recommended production target

```mermaid
flowchart TD
    B["Browser front end"] --> API["HTTPS application API"]
    API --> AUTH["Authentication service"]
    API --> DB["Product, inventory, customer, and order database"]
    API --> PAY["Payment provider"]
    PAY -->|Webhook| API
    API --> MAIL["Transactional email service"]
    API --> OBS["Logs, metrics, and alerts"]
```

In that architecture:

- The server retrieves authoritative product prices.
- The server validates inventory, quantities, discounts, shipping, and totals.
- Authentication controls customer and administrative actions.
- The payment provider handles sensitive payment details.
- Webhooks confirm payment independently of the browser.
- Orders use unique identifiers and idempotent processing.

## 12. Architecture improvement sequence

1. Centralize static product data and cart utilities.
2. Add automated tests around the current browser architecture.
3. Define API contracts and persistent data schemas.
4. Add secure authentication and catalog services.
5. Move pricing and order authority to the server.
6. Integrate payment, inventory, email, observability, and administrative workflows.

The detailed sequencing and acceptance criteria are maintained in `planning.md`.
