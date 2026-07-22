# Book & Cranny Development Plan

## 1. Product goal

Develop Book & Cranny from a polished static bookstore prototype into a maintainable, accessible, and deployable commerce application while preserving its warm bookstore identity and simple browsing experience.

## 2. Current baseline

The current version includes:

- Responsive homepage and navigation
- Three book categories
- Search, sorting, and price filtering
- Browser-persisted shopping cart
- Quantity limits and shipping calculation
- Simulated checkout and order confirmation
- Demonstration login and registration screens
- Organized `css/`, `js/`, and `img/` directories
- Static hosting compatibility with GitHub Pages

The current version does not include a production backend, real authentication, payment processing, inventory, or server-side orders.

## 3. Guiding principles

1. Keep one source of truth for products, pricing, and business rules.
2. Preserve progressive enhancement: essential browsing should remain understandable without complex tooling.
3. Treat accessibility, performance, security, and responsive behavior as acceptance criteria.
4. Separate demonstration behavior from production features.
5. Introduce a backend only when the project is ready to own server-side data and security responsibilities.

## 4. Priorities

| Priority | Meaning | Examples |
|---|---|---|
| P0 | Required before public production use | Secure backend, real authentication, server-side order validation |
| P1 | High-value maintainability and UX work | Shared product data, shared catalog module, accessibility testing |
| P2 | Product expansion | Favorites, reviews, recommendations, account order history |
| P3 | Optional enhancement | Advanced animation, personalization, analytics experiments |

## 5. Delivery phases

### Phase 0: Stabilized static prototype — completed

- Organize styles and scripts into named folders.
- Remove disconnected PHP and obsolete CSS files.
- Establish a shared design system.
- Make the cart and checkout functional with browser storage.
- Validate all pages at desktop and mobile breakpoints.
- Document the current implementation and limitations.

### Phase 1: Front-end maintainability

Goal: remove duplicated product and business logic without changing the hosting model.

- Create a single product catalog data file.
- Render category products from data rather than hard-coded table rows.
- Create shared catalog functions for search, sort, filter, toast, and add-to-cart.
- Move shipping threshold and fee into a shared configuration module.
- Replace inline `onclick` attributes with event listeners and stable data attributes.
- Add consistent empty, loading, success, and error states.
- Add automated formatting and linting.

Acceptance criteria:

- A product is defined in one place.
- Shipping rules are defined in one place.
- Education, Novel, and Children's pages share one tested catalog implementation.
- Existing cart and checkout behavior remains unchanged.

### Phase 2: Accessibility and quality engineering

Goal: make the storefront reliably usable by keyboard, screen-reader, mobile, and reduced-motion users.

- Audit heading order, landmarks, table semantics, labels, and alternative text.
- Test keyboard navigation and visible focus across every interactive element.
- Add accessible live regions for cart and form feedback.
- Review contrast against WCAG 2.2 AA.
- Respect `prefers-reduced-motion` throughout page-specific CSS.
- Add unit tests for pricing, quantity, and storage parsing.
- Add browser tests for browse → cart → checkout → confirmation.
- Add an automated broken-link and missing-asset check.

Acceptance criteria:

- Core shopping flow completes with keyboard only.
- Automated accessibility checks have no serious violations.
- Pricing and cart tests cover invalid or corrupted storage.
- All 12 pages pass desktop and mobile smoke tests.

### Phase 3: Production backend foundation

Goal: replace browser-authoritative data with secure server-side services.

- Select a backend platform and database.
- Create product, inventory, customer, cart, and order schemas.
- Add a versioned catalog API.
- Implement secure registration, login, logout, password reset, and session handling.
- Hash passwords with a modern password hashing algorithm.
- Validate all prices, quantities, stock, addresses, and orders on the server.
- Add role-based administrative access.
- Define privacy, retention, backup, and recovery requirements.

Important decision:

GitHub Pages can continue hosting the front end, but the API and database must run on a separate secure service. Alternatively, migrate the complete application to a platform that supports both front-end and backend deployment.

Acceptance criteria:

- The browser no longer decides authoritative prices or order totals.
- Passwords and sensitive customer information never appear in URLs or browser storage.
- Authentication and authorization are enforced server-side.
- Products and stock are retrieved from the database.

### Phase 4: Commerce integration

Goal: support real orders safely.

- Integrate a payment provider using hosted or tokenized payment components.
- Add payment webhooks and idempotent order processing.
- Reserve and decrement inventory safely.
- Generate unique order identifiers.
- Send transactional confirmation emails.
- Add order status and customer order history.
- Add cancellation, refund, and fulfillment workflows.
- Add fraud, rate-limit, audit-log, and monitoring controls.

Acceptance criteria:

- Payment details never pass through application code unless required and certified.
- Duplicate form submission cannot create duplicate charges or orders.
- Payment status is confirmed by the provider, not trusted from the browser.
- Inventory and order state remain consistent during failures.

### Phase 5: Product growth

- Favorites and wish lists
- Reviews and ratings with moderation
- Better full-catalog search and filters
- Related-book recommendations
- Discount and promotion rules
- Delivery tracking
- Content management or admin catalog tools
- Privacy-conscious analytics and conversion measurement

## 6. Recommended near-term backlog

| Order | Work item | Priority | Expected outcome |
|---:|---|---|---|
| 1 | Centralize product data | P1 | Eliminates HTML and JavaScript product duplication |
| 2 | Centralize cart and shipping utilities | P1 | Prevents calculation drift between cart and checkout |
| 3 | Remove inline event attributes | P1 | Improves separation, testing, and security posture |
| 4 | Add automated cart/pricing tests | P1 | Protects core functionality during refactoring |
| 5 | Complete accessibility audit | P1 | Improves usability and publication readiness |
| 6 | Decide static prototype versus production app | P0 | Determines hosting, security, and backend investment |
| 7 | Design backend data model and API | P0 for production | Establishes authoritative products and orders |
| 8 | Integrate real authentication | P0 for production | Replaces demonstration account behavior |

## 7. Testing strategy

### Every change

- JavaScript syntax validation
- Broken local reference check
- Desktop and mobile smoke test
- Browser console error check
- Git whitespace validation

### Cart or pricing changes

- New product
- Existing product merge by ISBN
- Quantity minimum and maximum
- Invalid browser storage recovery
- Shipping below, at, and above `₱799`
- Item removal and empty cart
- Checkout calculation agreement

### Account changes

- Valid and invalid email
- Password minimum and visibility toggle
- Keyboard focus and screen-reader labels
- Terms acceptance
- Country and date validation
- No sensitive values in URLs, logs, or storage for a production implementation

## 8. Release checklist

- All documentation reflects the deployed behavior.
- No unused, secret, generated, or environment-specific files are committed.
- All pages load with no missing assets or console errors.
- Core flows pass on current Chrome, Firefox, Edge, and a mobile viewport.
- Metadata, titles, favicon, and social preview are configured.
- GitHub Pages base paths and case-sensitive filenames are verified.
- A rollback point or release tag exists.
- Production deployments include monitoring, backups, and incident ownership.

## 9. Definition of done

A work item is complete when implementation, responsive behavior, accessibility, tests, documentation, and deployment impact have all been considered and verified. Visual completion alone is not sufficient for changes that affect data, authentication, pricing, or orders.
