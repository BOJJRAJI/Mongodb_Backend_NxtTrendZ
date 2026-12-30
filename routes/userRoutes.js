const express = require('express');
const router = express.Router();


const {getAllUsers,getUserById,updateUser,deleteUser}= require("../controllers/userController")

const {registerUser,loginUser}=require("../controllers/authController")

const { authenticateToken } = require('../middlewares/authenticateToken');

router.post('/register',registerUser)

router.post('/login',loginUser)

router.get('/',authenticateToken,getAllUsers)

router.get('/user/:id',authenticateToken,getUserById)

router.put('/user/:id',authenticateToken,updateUser)

router.delete('/user/:id',authenticateToken,deleteUser)


module.exports = router;