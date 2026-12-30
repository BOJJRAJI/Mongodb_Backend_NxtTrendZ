const express = require('express');
const router = express.Router();


const {createProduct} = require("../controllers/productController")

const {deleteProduct}=require("../controllers/productController")

const {getAllProducts} = require("../controllers/productController")

const {updateProduct}= require("../controllers/productController")

const {getProductById}=require("../controllers/productController")


const { authenticateToken } = require('../middlewares/authenticateToken');

const {roleAuthorization} = require('../middlewares/roleAuthorization');

router.get('/', authenticateToken, getAllProducts);

router.post("/",authenticateToken,roleAuthorization(['seller']),createProduct)

router.delete("/:id",authenticateToken,deleteProduct)

router.put("/:id",authenticateToken,updateProduct)

router.get("/:id",authenticateToken,getProductById)

module.exports = router;