const express = require("express");
const app = express();
const session = require("express-session");
const userRoute = require("./routes/userRoute");
const adminRoute = require("./routes/adminRoute");
const connectDB = require("./db/connectDB");
const nocache = require("nocache");

//nocache
app.use(nocache());

//session handel
app.use(
  session({
    secret: "secretkey",
    resave: false,
    saveUninitialized: false,
  })
);

//public files
app.use(express.static("public"));

//view engine
app.set("view engine", "ejs");

//parse inputs  
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//routes
app.use("/", userRoute);
app.use("/admin", adminRoute);

//database connection
connectDB();

app.listen(8000);
