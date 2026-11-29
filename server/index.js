const express = require('express');
const cors = require('cors');
const {connect} = require('mongoose');
require('dotenv').config();
const upload = require("express-fileupload")


const app = express();

const allowedOrigins = [ 
    "http://localhost:5173", 
    "https://restaurant-app-1-rvx6.onrender.com",
    "https://ghanarestaurantshub.com",
    "https://www.ghanarestaurantshub.com" 
];

app.use(express.json({extended: true}))
app.use(express.urlencoded({extended: true}))
app.use(cors({credentials:true, origin: allowedOrigins}));
app.use(upload());
app.use('/uploads', express.static(__dirname + '/uploads'));


const userRoutes = require("./routes/userRoutes");
const restaurantRoutes = require("./routes/restuarantRoutes");
const contactFormRoute = require("./routes/contactFormRoute");
const {notFound, errorHandler} = require("./middleware/errorMiddleWare") 

app.use('/api/users', userRoutes);
app.use('/api/restaurants', restaurantRoutes);
app.use('/api/contact', contactFormRoute);
app.use(notFound)
app.use(errorHandler)

const PORT = process.env.PORT || 5000;

connect(process.env.MONGO_URI).then(app.listen(PORT, ()=>console.log(`Server running on port ${PORT}`))).catch(error => {console.log("MongoDB connection failed:", error)});



