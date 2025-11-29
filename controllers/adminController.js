const adminModel = require("../models/adminModel");
const bcrypt = require("bcrypt");
const saltRound = 10;
const userModel = require("../models/userModel");

//Login Page
const loginPage = (req, res) => {
  res.render("admin/adminLogin", { adminLoginstatus: "Enter Credentials" });
};

//Login Admin
const loginAdmin = async (req, res) => {
  try {
    const { username, password } = req.body;

    const admin = await adminModel.findOne({ username });

    //username invalid
    if (!admin)
      return res.render("admin/adminLogin", {
        adminLoginstatus: "Invalid Credentials",
      });

    //match the password
    const isMatch = await bcrypt.compare(password, admin.password);

    //password Invalid
    if (!isMatch)
      return res.render("admin/adminLogin", {
        adminLoginstatus: "Invalid password",
      });

    //login success
    req.session.admin = username;
    res.redirect("/admin/dashboard");
  } catch (err) {
    res.render("admin/adminLogin", {
      adminLoginstatus: "somthing went wrong please try again",
    });
  }
};

//admin dashboard
const dashboard = async (req, res) => {
  try {
    const users = await userModel.find().sort({ username: 1 });
    const usercount = await userModel.find().countDocuments();
    res.render("admin/dashboard", { users, usercount });
  } catch (err) {
    res.redirect("/admin/dashboard");
    console.error(err);
  }
};

//search user
const searchUser = async (req, res) => {
  try {
    const { search } = req.body;

    //search data
    const users = await userModel
      .find({
        $or: [
          { username: new RegExp(search, "i") },
          { email: new RegExp(search, "i") },
        ],
      })
      .sort({ username: 1 });

    //count user
    const usercount = await userModel
      .find({
        $or: [
          { username: new RegExp(search, "i") },
          { email: new RegExp(search, "i") },
        ],
      })
      .countDocuments();

    //render with search value
    res.render("admin/dashboard", { users, usercount });
  } catch (err) {
    console.log(err);
  }
};

// add new user
const addUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    //check username or email is already exsist
    const existingUser = await userModel.findOne({
      $or: [{ username }, { email }],
    });
    if (existingUser) {
      return console.log("username or email is already exsist");
    }

    //password encrypt
    const hashedPassword = await bcrypt.hash(password, 10);

    //add user if not exsist
    const user = new userModel({
      username,
      email,
      password: hashedPassword,
    });
    await user.save();

    //redirect to dashboard
    res.redirect("/admin/dashboard");
  } catch (err) {
    console.log(err);
  }
};

//edit user
const editUser = async (req, res) => {
  try {
    const { id, username, email, password } = req.body;

    //check if username exsist
    const exsistUsername = await userModel.findOne({ username });
    if (exsistUsername && exsistUsername.id !== id) {
      return res.redirect("/admin/dashboard");
    }

    //check if email exsist
    const exsistEmail = await userModel.findOne({ email });
    if (exsistEmail && exsistEmail.id !== id) {
      return res.redirect("/admin/dashboard");
    }

    //edit username
    if (username !== id.username && username.trim() !== "") {
      await userModel.updateOne({ _id: id }, { $set: { username: username } });
    }

    //edit email
    if (email !== id.email && email.trim() !== "") {
      await userModel.updateOne({ _id: id }, { $set: { email: email } });
    }

    //edit password
    if (password !== id.password && password.trim() !== "") {
      const hashedPassword = await bcrypt.hash(password, 10);
      await userModel.updateOne(
        { _id: id },
        { $set: { password: hashedPassword } }
      );
    }

    return res.redirect("/admin/dashboard");
  } catch (err) {
    return res.redirect('/admin/dashboard')
  }
};

//delete user
const deleteUser = async (req, res) => {
  try {
    const userId = req.body.id;

    //check id is exsist or not
    const exsistId = await userModel.findOne({ _id: userId });
    if (!exsistId) return res.redirect("/admin/dashboard");

    //delete user
    await userModel.deleteOne({ _id: userId });

    //redirect to dashboard
    return res.redirect("/admin/dashboard");
  } catch (err) {
    return res.redirect("/admin/dashboard");
  }
};

//admin logout
const logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.redirect("/admin/dashboard");
    }
  });
  res.clearCookie("connect.sid");
  res.redirect("/admin");
};

module.exports = {
  loginPage,
  loginAdmin,
  dashboard,
  logout,
  deleteUser,
  editUser,
  addUser,
  searchUser,
};
