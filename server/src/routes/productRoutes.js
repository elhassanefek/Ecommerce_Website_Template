const express = require("express");
const productController = require("../controllers/productController");
const authController = require("../controllers/authController");

const router = express.Router();

// ======================
// PUBLIC ROUTES
// ======================

/**
 * @swagger
 * /api/v1/products/:
 *   get:
 *     tags: [Products]
 *     summary: List/search products
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search by name/description
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *       - in: query
 *         name: brand
 *         schema:
 *           type: string
 *       - in: query
 *         name: min
 *         schema:
 *           type: number
 *         description: Minimum price
 *       - in: query
 *         name: max
 *         schema:
 *           type: number
 *         description: Maximum price
 *       - in: query
 *         name: inStock
 *         schema:
 *           type: boolean
 *       - in: query
 *         name: isActive
 *         schema:
 *           type: boolean
 *       - in: query
 *         name: isFeatured
 *         schema:
 *           type: boolean
 *       - in: query
 *         name: tag
 *         schema:
 *           type: string
 *       - in: query
 *         name: sort
 *         schema:
 *           type: string
 *         description: "Sort field (e.g. -createdAt, price)"
 *       - in: query
 *         name: fields
 *         schema:
 *           type: string
 *         description: Fields to include (comma-separated)
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *     responses:
 *       200:
 *         description: Paginated product list
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                 results:
 *                   type: integer
 *                 data:
 *                   type: object
 *                   properties:
 *                     products:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Product'
 *                     pagination:
 *                       $ref: '#/components/schemas/Pagination'
 */
router.get("/", productController.getAllProducts);

// ======================
// PROTECTED ROUTES
// ======================
router.use(authController.protect(true));

/**
 * @swagger
 * /api/v1/products/export:
 *   get:
 *     tags: [Products]
 *     summary: Export products as CSV or JSON (admin)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: format
 *         schema:
 *           type: string
 *           enum: [csv, json]
 *           default: csv
 *       - in: query
 *         name: includeInactive
 *         schema:
 *           type: boolean
 *     responses:
 *       200:
 *         description: File download
 */
router.get(
  "/export",
  authController.restrictTo("admin"),
  productController.exportProducts,
);

/**
 * @swagger
 * /api/v1/products/{id}:
 *   get:
 *     tags: [Products]
 *     summary: Get product by ID with reviews and related products
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Product details with reviews, related products, price history
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                 data:
 *                   type: object
 *                   properties:
 *                     product:
 *                       $ref: '#/components/schemas/Product'
 *                     related:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Product'
 *                     priceHistory:
 *                       type: array
 *                     meta:
 *                       type: object
 *                       properties:
 *                         totalReviews:
 *                           type: integer
 *                         averageRating:
 *                           type: number
 *       404:
 *         description: Product not found
 */
router.get("/:id", productController.getProductById);

/**
 * @swagger
 * /api/v1/products/{id}/analytics:
 *   get:
 *     tags: [Products]
 *     summary: Get product analytics (admin)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Product analytics data
 */
router.get(
  "/:id/analytics",
  authController.restrictTo("admin"),
  productController.getProductAnalytics,
);

// Apply admin restriction to all routes below
router.use(authController.restrictTo("admin"));

/**
 * @swagger
 * /api/v1/products/:
 *   post:
 *     tags: [Products]
 *     summary: Create a new product (admin)
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [name, basePrice, stock, category]
 *             properties:
 *               name:
 *                 type: string
 *               basePrice:
 *                 type: number
 *               description:
 *                 type: string
 *               shortDescription:
 *                 type: string
 *               category:
 *                 type: string
 *               brand:
 *                 type: string
 *               stock:
 *                 type: integer
 *               tags:
 *                 type: string
 *                 description: Comma-separated tags
 *               specifications:
 *                 type: string
 *                 description: JSON string of specifications array
 *               variants:
 *                 type: string
 *                 description: JSON string of variants array
 *               images:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *               thumbnail:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Product created
 */
router.post("/", productController.uploadProductImagesMiddleware, productController.createProduct);

/**
 * @swagger
 * /api/v1/products/inactive/list:
 *   get:
 *     tags: [Products]
 *     summary: List inactive products (admin)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of inactive products
 */
router.get("/inactive/list", productController.getInactiveProducts);

/**
 * @swagger
 * /api/v1/products/bulk/status:
 *   patch:
 *     tags: [Products]
 *     summary: Bulk update product status (admin)
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [productIds, status]
 *             properties:
 *               productIds:
 *                 type: array
 *                 items:
 *                   type: string
 *               status:
 *                 type: string
 *                 enum: [active, inactive, draft]
 *     responses:
 *       200:
 *         description: Bulk status updated
 */
router.patch("/bulk/status", productController.bulkUpdateStatus);

/**
 * @swagger
 * /api/v1/products/bulk/update:
 *   patch:
 *     tags: [Products]
 *     summary: Bulk update products (admin)
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [ids, updateFields]
 *             properties:
 *               ids:
 *                 type: array
 *                 items:
 *                   type: string
 *               updateFields:
 *                 type: object
 *                 description: Fields to update
 *     responses:
 *       200:
 *         description: Products updated
 */
router.patch("/bulk/update", productController.bulkUpdateProducts);

/**
 * @swagger
 * /api/v1/products/{id}:
 *   patch:
 *     tags: [Products]
 *     summary: Update a product (admin)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               basePrice:
 *                 type: number
 *               description:
 *                 type: string
 *               category:
 *                 type: string
 *               brand:
 *                 type: string
 *               stock:
 *                 type: integer
 *               images:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *     responses:
 *       200:
 *         description: Product updated
 *   delete:
 *     tags: [Products]
 *     summary: Soft-delete a product (admin)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Product soft-deleted
 */
router
  .route("/:id")
  .patch(productController.uploadProductImagesMiddleware, productController.updateProduct)
  .delete(productController.deleteProduct);

/**
 * @swagger
 * /api/v1/products/{productId}/variants:
 *   get:
 *     tags: [Products]
 *     summary: List product variants (admin)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of variants
 *   post:
 *     tags: [Products]
 *     summary: Create a product variant (admin)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductVariant'
 *     responses:
 *       201:
 *         description: Variant created
 */
router
  .route("/:productId/variants")
  .get(productController.getProductVariants)
  .post(productController.createProductVariant);

/**
 * @swagger
 * /api/v1/products/{productId}/variants/{variantId}:
 *   get:
 *     tags: [Products]
 *     summary: Get a single variant (admin)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: variantId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Variant found
 *   patch:
 *     tags: [Products]
 *     summary: Update a variant (admin)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: variantId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductVariant'
 *     responses:
 *       200:
 *         description: Variant updated
 *   delete:
 *     tags: [Products]
 *     summary: Delete a variant (admin)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: variantId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Variant deleted
 */
router
  .route("/:productId/variants/:variantId")
  .get(productController.getProductVariant)
  .patch(productController.updateProductVariant)
  .delete(productController.deleteProductVariant);

/**
 * @swagger
 * /api/v1/products/{id}/restore:
 *   patch:
 *     tags: [Products]
 *     summary: Restore a soft-deleted product (admin)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Product restored
 */
router.patch("/:id/restore", productController.restoreProduct);

/**
 * @swagger
 * /api/v1/products/{id}/permanent:
 *   delete:
 *     tags: [Products]
 *     summary: Permanently delete a product (admin)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Product permanently deleted
 */
router.delete("/:id/permanent", productController.deleteProductPermanently);

/**
 * @swagger
 * /api/v1/products/{id}/featured:
 *   patch:
 *     tags: [Products]
 *     summary: Toggle featured status (admin)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Featured status toggled
 */
router.patch("/:id/featured", productController.toggleFeaturedStatus);

/**
 * @swagger
 * /api/v1/products/{id}/stock:
 *   patch:
 *     tags: [Products]
 *     summary: Update product stock (admin)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [stock]
 *             properties:
 *               stock:
 *                 type: integer
 *               reason:
 *                 type: string
 *     responses:
 *       200:
 *         description: Stock updated
 */
router.patch("/:id/stock", productController.updateProductStock);

/**
 * @swagger
 * /api/v1/products/{id}/images:
 *   post:
 *     tags: [Products]
 *     summary: Upload product images (admin)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               images:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *                 maxItems: 10
 *               thumbnail:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Images uploaded
 */
router.post(
  "/:id/images",
  productController.uploadProductImagesMiddleware,
  productController.resizeProductImages,
  productController.uploadProductImages,
);

/**
 * @swagger
 * /api/v1/products/{id}/images/{imageId}:
 *   delete:
 *     tags: [Products]
 *     summary: Delete a product image (admin)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: imageId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Image deleted
 */
router.delete(
  "/:id/images/:imageId",
  productController.deleteProductImage,
);

/**
 * @swagger
 * /api/v1/products/{id}/price-history:
 *   get:
 *     tags: [Products]
 *     summary: Get price history for a product
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Price history
 */
router.get(
  "/:id/price-history",
  productController.getProductPriceHistory,
);

module.exports = router;
