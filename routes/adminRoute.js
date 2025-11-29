const express = require('express')
const router = express.Router()
const adminController = require('../controllers/adminController')
const auth = require('../middleware/adminAuth')

//admin page
router.get('/',auth.isLogin,adminController.loginPage)

//admin login
router.post('/',adminController.loginAdmin)

//admin panal
router.get('/dashboard',auth.checkSession,adminController.dashboard)

//search
router.post('/search',auth.checkSession,adminController.searchUser)

//add new user
router.post('/add',auth.checkSession,adminController.addUser)

//edit user
router.post('/edit',auth.checkSession,adminController.editUser)

//delete user
router.post('/delete',auth.checkSession,adminController.deleteUser)

//admin logout 
router.get('/logout',auth.checkSession,adminController.logout)

module.exports = router