const express = require("express");
const customerController = require("./../controllers/customerController");
const authController = require("./../controllers/authController");

const router = express.Router();

/**
 * @swagger
 * /api/v1/customers/guest/orders:
 *   get:
 *     tags: [Customers]
 *     summary: Get guest purchase history by email
 *     parameters:
 *       - in: query
 *         name: guestEmail
 *         required: true
 *         schema:
 *           type: string
 *           format: email
 *     responses:
 *       200:
 *         description: Purchase history returned
 *       400:
 *         description: Email required
 */
router.get("/guest/orders", customerController.getCustomerPurchaseHistory);

// Protected routes
router.use(authController.protect);

/**
 * @swagger
 * /api/v1/customers/me/purchase-history:
 *   get:
 *     tags: [Customers]
 *     summary: Get own purchase history
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Purchase history
 */
router.get(
  "/me/purchase-history",
  customerController.getCustomerPurchaseHistory,
);

// Admin-only routes
router.use(authController.restrictTo("admin"));

/**
 * @swagger
 * /api/v1/customers/analytics:
 *   get:
 *     tags: [Customers]
 *     summary: Get customer analytics (admin)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Analytics data including top spenders, segmentation, retention
 */
router.get("/analytics", customerController.getCustomerAnalytics);

/**
 * @swagger
 * /api/v1/customers/{customerId}/purchase-history:
 *   get:
 *     tags: [Customers]
 *     summary: Get any customer's purchase history (admin)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: customerId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Purchase history
 */
router.get(
  "/:customerId/purchase-history",
  customerController.getCustomerPurchaseHistory,
);

/**
 * @swagger
 * /api/v1/customers/{customerId}/loyalty:
 *   patch:
 *     tags: [Customers]
 *     summary: Update customer loyalty tier (admin)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: customerId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [loyaltyTier, points]
 *             properties:
 *               loyaltyTier:
 *                 type: string
 *                 enum: [bronze, silver, gold, platinum]
 *               points:
 *                 type: integer
 *               notes:
 *                 type: string
 *     responses:
 *       200:
 *         description: Loyalty updated
 */
router.patch("/:customerId/loyalty", customerController.updateLoyaltyStatus);

/**
 * @swagger
 * /api/v1/customers/{customerId}/lifetime-value:
 *   get:
 *     tags: [Customers]
 *     summary: Get customer lifetime value (admin)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: customerId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lifetime value stats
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
 *                     totalSpent:
 *                       type: number
 *                     orderCount:
 *                       type: integer
 *                     averageOrderValue:
 *                       type: number
 *                     customerSince:
 *                       type: string
 *                       format: date-time
 *                     lastPurchase:
 *                       type: string
 *                       format: date-time
 *                     daysAsCustomer:
 *                       type: integer
 */
router.get(
  "/:customerId/lifetime-value",
  customerController.getCustomerLifetimeValue,
);

module.exports = router;
