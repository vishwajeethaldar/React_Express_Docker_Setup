const express = require('express');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 5001;

// Middleware
app.use(cors()); // Allow requests from our React client
app.use(express.json()); // Allow us to parse JSON in request bodies

// --- API Routes Will Go Here ---

// A simple test route to make sure the server is working
app.get('/api', (req, res) => {
  res.json({ message: "Hello from the GemVision AI server!" });
});


// Start the server
app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});
