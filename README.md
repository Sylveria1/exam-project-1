# Cove - Exam Project 1

A responsive online shop created for Noroff Front-end Development Exam Project 1. Cove lets users browse products, create an account, log in, manage a cart and complete a simulated checkout.

## Project links

- [Live website](https://sylveria1.github.io/exam-project-1/)
- [GitHub repository](https://github.com/Sylveria1/exam-project-1)
- [GitHub Project board](https://github.com/users/Sylveria1/projects/4)
- [Figma designs and style guide](https://www.figma.com/design/vlQjoek7L80lBxRQNqoyXA/Exam-Project-1)

## Features

- Three-product carousel with animated transitions, arrows and indicators.
- Responsive grid of 12 selected products.
- Product details with prices, ratings, reviews, tags and a shareable link.
- Account registration, login and logout.
- Cart with quantity controls, item removal, clear-cart functionality and totals.
- Delivery form and payment-method selection.
- Simulated checkout and order confirmation.
- Loading indicators, error feedback and form validation.

## Built with

- HTML
- CSS
- Vanilla JavaScript with ES modules
- Noroff API v2
- Figma
- GitHub Pages

## Run locally

1. Clone the repository:

   git clone https://github.com/Sylveria1/exam-project-1.git

2. Open the project folder in VS Code.
3. Start a local web server, such as the Live Server extension.
4. Open `index.html` through that server.

No package installation or build step is required.

## Accounts and storage

Registration requires an email address ending in `@stud.noroff.no`.
Accounts are managed by the Noroff API.

The application stores the access token, logged-in email and cart in
the browser's localStorage. Cart contents persist after refreshing.

Checkout is a demonstration. No real payment is processed.

## Testing

Manual checks included:

- The complete shopping journey at a mobile viewport width.
- Carousel navigation, indicators and wraparound.
- Login, logout and incorrect-credential feedback.
- Registration input validation.
- Cart quantity changes, removal, clearing and totals.
- Required checkout fields and clearing the cart after purchase.
- Product-loading error feedback by blocking the API request in DevTools, followed by successful loading after unblocking it.

## Credits

- Product data and images: [Noroff API](https://docs.noroff.dev/docs/v2/basic/online-shop)
- Fonts: Lora and Source Sans 3 from [Google Fonts](https://fonts.google.com/)
- AI assistance is documented in [AI_LOG.md](./AI_LOG.md).

## Author

Trym Ferdinand Arneberg
