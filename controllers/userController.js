const userModel = require("../models/userModel");
const bcrypt = require("bcrypt");
const saltRound = 10;

//signup page
const signupPage = (req, res) => {
  res.render("user/signup", {
    signupstatus:
      req.session.message != null
        ? req.session.message
        : "Enter Your Credentials",
  });
  req.session.message = null;
};

//signup user
const signupUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    //user is already exsist
    const existingUser = await userModel.findOne({
      $or: [{ username }, { email }],
    });
    if (existingUser) {
      return res.render("user/signup", {
        signupstatus: "Username or Email already Used",
      });
    }

    //encrypt password
    const hashedPassword = await bcrypt.hash(password, saltRound);

    //user is not exsist
    const newUser = new userModel({
      username,
      email,
      password: hashedPassword,
    });
    await newUser.save();

    //redirect to login page
    req.session.message = "Signup Successfully Please Login";
    res.redirect("/login");

    //error check
  } catch (error) {
    req.session.message = "Something Went Wrong Please Try Again";
    res.redirect("/signup");
  }
};

//login page
const loginPage = (req, res) => {
  res.render("user/login", {
    loginstatus:
      req.session.message != null
        ? req.session.message
        : "Enter Your Credentials",
  });
  req.session.message = null;
};

//login user
const loginUser = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await userModel.findOne({ username });

    //if username is incorrect
    if (!user) {
      return res.render("user/login", { loginstatus: "Invalid Username" });
    }

    //decrypt password
    const isMatch = await bcrypt.compare(password, user.password);

    //if password is incorrect
    if (!isMatch) {
      return res.render("user/login", { loginstatus: "Invalid Password" });
    }

    //login success
    req.session.user = username;
    res.redirect("/");
  } catch (err) {
    req.session.message = "Something Went Wrong Please Try Again";
    res.redirect("/login");
  }
};

//home page
const homepage = (req, res) => {
  const product = [
    { name: "hawshaygah" },
    { name: "kaku" },
    { name: "kakku" },
    { name: "manu" },
    { name: "manu" },
    { name: "manu" },
    { name: "manu" },
    { name: "manu" },
    { name: "manu" },
    { name: "manu" },
    { name: "manu" },
    { name: "anu" },
  ];
  return res.render("user/Home", { product });
};

//logout function
const logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.redirect("/");
    }
  });
  res.clearCookie("connect.sid");
  res.redirect("/login");
};

module.exports = {
  signupPage,
  signupUser,
  loginPage,
  loginUser,
  homepage,
  logout,
};
