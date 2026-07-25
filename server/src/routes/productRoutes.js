const express = require("express");
const productController = require("../controllers/productController");
const authController = require("../controllers/authController");

const router = express.Router();

// ======================
// PUBLIC ROUTES
// ======================

router.get("/", productController.getAllProducts);

// ======================
// PROTECTED ROUTES
// ======================
router.use(authController.protect(true));

// Export products route (admin only)
router.get(
  "/export",
  authController.restrictTo("admin"),
  productController.exportProducts,
);

// Get product by ID (must come after specific routes)
router.get("/:id", productController.getProductById);

// Analytics route (admin only)
router.get(
  "/:id/analytics",
  authController.restrictTo("admin"),
  productController.getProductAnalytics,
);

// Apply admin restriction to all routes below
router.use(authController.restrictTo("admin"));

// Create a new product
router.post("/", productController.uploadProductImagesMiddleware, productController.createProduct);

router.get("/inactive/list", productController.getInactiveProducts);

router.patch("/bulk/status", productController.bulkUpdateStatus);

router.patch("/bulk/update", productController.bulkUpdateProducts);

// GET /:id is already defined in public routes
router
  .route("/:id")
  .patch(productController.uploadProductImagesMiddleware, productController.updateProduct)
  .delete(productController.deleteProduct);

router
  .route("/:productId/variants")
  .get(productController.getProductVariants)
  .post(productController.createProductVariant);

router
  .route("/:productId/variants/:variantId")
  .get(productController.getProductVariant)
  .patch(productController.updateProductVariant)
  .delete(productController.deleteProductVariant);

router.patch("/:id/restore", productController.restoreProduct); // Restore soft-deleted
router.delete("/:id/permanent", productController.deleteProductPermanently); // Hard delete
router.patch("/:id/featured", productController.toggleFeaturedStatus); // Toggle featured
router.patch("/:id/stock", productController.updateProductStock); // Product images
router.post(
  "/:id/images",
  authController.protect,
  authController.restrictTo("admin"),
  productController.uploadProductImagesMiddleware,
  productController.resizeProductImages,
  productController.uploadProductImages,
);

router.delete(
  "/:id/images/:imageId",
  authController.protect,
  authController.restrictTo("admin"),
  productController.deleteProductImage,
);

// Get price history for a product
router.get(
  "/:id/price-history",
  authController.protect,
  productController.getProductPriceHistory,
);

module.exports = router;
