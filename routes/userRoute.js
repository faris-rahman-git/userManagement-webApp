const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const auth = require("../middleware/userAuth");

//signup page
router.get("/signup", auth.isLogin, userController.signupPage);

//signup user
router.post("/signup", userController.signupUser);

//login page
router.get("/login", auth.isLogin, userController.loginPage);

//login user
router.post("/login", userController.loginUser);

//home page
router.get("/", auth.checkSession, userController.homepage);

//logout function
router.get("/logout",auth.checkSession, userController.logout);

module.exports = router;
