// Load environment variables early
require('dotenv').config();
const router = require('./routers/router.js');
const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve static files from the public/ folder (CSS, images, client-side JS)
app.use(express.static(path.join(__dirname, 'public')));

app.use(router)
// Start server
const PORT = process.env.PORT || 3000;



app.listen(PORT, () => {
mongoose.connect(process.env.MONGODB_URI)
	.then(() => {
		console.log('MongoDB bağlantısı başarılı');	
	})
	.catch(err => console.error('MongoDB bağlantı hatası:', err));
	console.log(`Sunucu ayakta — port: ${PORT}`);
});


