const express = require('express');

const {
    getAllProducts,
    getProductDetails,
    updateProduct,
    deleteProduct,
    getProductReviews,
    deleteReview,
    createProductReview,
    createProduct,
    getAdminProducts,
    getProducts,
    getSimilarProducts
} = require('../controllers/productController');

const { isAuthenticatedUser, authorizeRoles } = require('../middlewares/auth');

const router = express.Router();


// Get All Products
router.get('/',getAllProducts);

// Get Products for Slider
router.route('/all').get(getProducts);


// 🔥 Get Similar Products
router.route('/:id/similar').get(getSimilarProducts);


// Admin Products
router.route('/admin/products')
.get(isAuthenticatedUser, authorizeRoles("admin"), getAdminProducts);


// Create Product (Admin)
router.route('/admin/product/new')
.post(isAuthenticatedUser, authorizeRoles("admin"), createProduct);


// Update & Delete Product (Admin)
router.route('/admin/product/:id')
.put(isAuthenticatedUser, authorizeRoles("admin"), updateProduct)
.delete(isAuthenticatedUser, authorizeRoles("admin"), deleteProduct);


// Get Single Product
router.route('/:id').get(getProductDetails);


// Create or Update Review
router.route('/review')
.put(isAuthenticatedUser, createProductReview);


// Admin Reviews
router.route('/admin/reviews')
.get(getProductReviews)
.delete(isAuthenticatedUser, deleteReview);

module.exports = router;
