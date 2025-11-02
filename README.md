# Restaurant Billing Website

A complete restaurant billing system built with HTML, CSS, and JavaScript. Features menu management, cart functionality, QR code payment, bill printing, and monthly sales reporting.

## Features

- **Menu Management (CRUD)**: Add, edit, and delete menu items
- **Interactive Menu Display**: Click items to add them to cart
- **Shopping Cart**: Manage quantities and view bill summary
- **Payment System**: Generate dynamic QR code for payments
- **Bill Printing**: Print bills in a professional format
- **Monthly Sales Report**: View sales data in table or chart format
- **Data Persistence**: All data stored in browser localStorage

## Default Menu Items

The system comes with the following pre-loaded items:
- Idly - ₹30
- Puttu - ₹35
- Poori - ₹40
- Coffee - ₹25
- Dosa - ₹50
- Vada - ₹30

## Setup Instructions

1. Open `index.html` in a modern web browser
2. No server setup required - works directly from file system
3. All data is stored in browser localStorage

## Usage

### Adding Items to Cart
- Click on any menu item to add it to the cart
- Use + and - buttons to adjust quantities
- Remove items using the trash icon

### Managing Menu
- Click "Manage Menu" button in the header
- Add new items with name, price, and image URL
- Edit or delete existing items

### Payment
- Click "Pay Now" to generate a QR code
- Complete payment using the QR code
- Orders are automatically saved to sales report

### Sales Report
- Click "Sales Report" to view monthly sales
- Toggle between table view and chart view
- See aggregated sales data by month

### Printing Bills
- Click "Print Bill" to print the current bill
- Bill will be formatted for printing

## Technologies Used

- HTML5
- CSS3 (with modern features like Grid and Flexbox)
- Vanilla JavaScript (ES6+)
- QRCode.js (via CDN) - for QR code generation
- Chart.js (via CDN) - for sales charts
- Font Awesome (via CDN) - for icons

## Browser Compatibility

Works on all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Notes

- Images should be placed in the `images/` folder
- If images are not found, placeholder images will be used
- To customize the UPI payment QR code, edit the `paymentString` in `BillingManager.showQRCode()` function
- All data is stored locally in your browser - clearing browser data will delete all information

