const path = require('path');
const express = require('express');
const bodyParser = require('body-parser');

const middleware = require('./middleware');
const api = require('./api');

// Set the port
const port = process.env.PORT || 3000;

// Boot the app
const app = express();

// Serve public directory
app.use(express.static(path.join(__dirname, 'public')));

// Enable CORS
app.use(middleware.cors);

// Parse JSON bodies
app.use(bodyParser.json());

// ------------------ ROUTES ------------------

// Root route
app.get('/', api.handleRoot);

// Product routes
app.get('/products', api.listProducts);
app.get('/products/:id', api.getProduct);
app.post('/products', api.createProduct);
app.put('/products/:id', api.updateProduct);
app.delete('/products/:id', api.deleteProduct);

// 404 handler
app.use(middleware.notFound);

// Error handler
app.use(middleware.handleError);

// Boot the server
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
