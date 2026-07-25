const express = require("express");
const orderController = require("./../controllers/orderController");
const customerController = require("./../controllers/customerController");
const authController = require("./../controllers/authController");

const router = express.Router();

/**
 * @swagger
 * /api/v1/orders/:
 *   post:
 *     tags: [Orders]
 *     summary: Create a new order
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [fullName, phone, country, city, street, postalCode, paymentMethod]
 *             properties:
 *               productId:
 *                 type: string
 *                 description: Single product ID (for direct purchase)
 *               quantity:
 *                 type: integer
 *                 default: 1
 *               fullName:
 *                 type: string
 *               phone:
 *                 type: string
 *               country:
 *                 type: string
 *               city:
 *                 type: string
 *               street:
 *                 type: string
 *               postalCode:
 *                 type: string
 *               notes:
 *                 type: string
 *               guestEmail:
 *                 type: string
 *               guestName:
 *                 type: string
 *               paymentMethod:
 *                 type: string
 *                 enum: [cash, paypal, stripe, card]
 *               provider:
 *                 type: string
 *               paymentID:
 *                 type: string
 *               payerEmail:
 *                 type: string
 *               receiptUrl:
 *                 type: string
 *     responses:
 *       201:
 *         description: Order created
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                 message:
 *                   type: string
 *                 order:
 *                   $ref: '#/components/schemas/Order'
 *       400:
 *         description: Validation error
 */
router.post("/", orderController.createOrder);

/**
 * @swagger
 * /api/v1/orders/convert-cart:
 *   post:
 *     tags: [Orders]
 *     summary: Convert cart to order
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [shippingAddress, paymentMethod]
 *             properties:
 *               paymentDetails:
 *                 type: object
 *                 properties:
 *                   paymentID:
 *                     type: string
 *                   payerEmail:
 *                     type: string
 *                   cardLast4:
 *                     type: string
 *                   receiptUrl:
 *                     type: string
 *               shippingAddress:
 *                 $ref: '#/components/schemas/ShippingAddress'
 *               paymentMethod:
 *                 type: string
 *                 enum: [cash, paypal, stripe, card]
 *               guestEmail:
 *                 type: string
 *     responses:
 *       201:
 *         description: Order created from cart
 *       400:
 *         description: Cart empty or cannot convert
 */
router.post("/convert-cart", orderController.createOrderFromCart);

// Protected routes (require authentication)
router.use(authController.protect);

/**
 * @swagger
 * /api/v1/orders/:
 *   get:
 *     tags: [Orders]
 *     summary: List orders for current user
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [processing, confirmed, shipped, delivered, cancelled]
 *       - in: query
 *         name: createdAfter
 *         schema:
 *           type: string
 *           format: date
 *       - in: query
 *         name: createdBefore
 *         schema:
 *           type: string
 *           format: date
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *       - in: query
 *         name: sort
 *         schema:
 *           type: string
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Paginated order list
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                 results:
 *                   type: integer
 *                 pagination:
 *                   type: object
 *                   properties:
 *                     totalOrders:
 *                       type: integer
 *                     totalPages:
 *                       type: integer
 *                     currentPage:
 *                       type: integer
 *                     limit:
 *                       type: integer
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Order'
 */
router.get("/", orderController.getAllOrders);

/**
 * @swagger
 * /api/v1/orders/{orderId}:
 *   get:
 *     tags: [Orders]
 *     summary: Get a single order
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: orderId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Order details
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                 data:
 *                   $ref: '#/components/schemas/Order'
 *       404:
 *         description: Order not found
 */
router.get("/:orderId", orderController.getMyOrderById);

/**
 * @swagger
 * /api/v1/orders/{orderId}/cancel:
 *   patch:
 *     tags: [Orders]
 *     summary: Cancel own order
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: orderId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               guestEmail:
 *                 type: string
 *     responses:
 *       200:
 *         description: Order cancelled
 *       400:
 *         description: Cannot cancel order
 */
router.patch("/:orderId/cancel", orderController.cancelMyOrder);

// Admin-only routes
router.use(authController.restrictTo("admin"));

/**
 * @swagger
 * /api/v1/orders/analytics/total-revenue:
 *   get:
 *     tags: [Orders]
 *     summary: Get total revenue analytics (admin)
 *     security:
 *       - bearerAuth: []
 *     parameters:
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
 *         name: paymentMethod
 *         schema:
 *           type: string
 *           enum: [cash, paypal, stripe, card]
 *     responses:
 *       200:
 *         description: Revenue analytics
 */
router.get("/analytics/total-revenue", orderController.getTotalRevenue);

/**
 * @swagger
 * /api/v1/orders/analytics/orders-count-by-status:
 *   get:
 *     tags: [Orders]
 *     summary: Get order count by status (admin)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Order counts grouped by status
 */
router.get(
  "/analytics/orders-count-by-status",
  orderController.getOrdersCountByStatus,
);

/**
 * @swagger
 * /api/v1/orders/analytics/top-products:
 *   get:
 *     tags: [Orders]
 *     summary: Get top selling products (admin)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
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
 *     responses:
 *       200:
 *         description: Top selling products
 */
router.get("/analytics/top-products", orderController.getTopSellingProducts);

/**
 * @swagger
 * /api/v1/orders/analytics/top-customers:
 *   get:
 *     tags: [Orders]
 *     summary: Get top spending customers (admin)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Top customers
 */
router.get("/analytics/top-customers", orderController.getTopCustomers);

/**
 * @swagger
 * /api/v1/orders/analytics/most-reviewed-products:
 *   get:
 *     tags: [Orders]
 *     summary: Get most reviewed products (admin)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Most reviewed products
 */
router.get(
  "/analytics/most-reviewed-products",
  orderController.getMostReviewedProducts,
);

/**
 * @swagger
 * /api/v1/orders/analytics/customer-lifetime-value:
 *   get:
 *     tags: [Orders]
 *     summary: Get customer lifetime value analytics (admin)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Customer lifetime value data
 */
router.get(
  "/analytics/customer-lifetime-value",
  customerController.getCustomerLifetimeValue,
);

/**
 * @swagger
 * /api/v1/orders/analytics/avg-time-between-orders:
 *   get:
 *     tags: [Orders]
 *     summary: Get average time between orders (admin)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Average time between orders
 */
router.get(
  "/analytics/avg-time-between-orders",
  orderController.getAvgTimeBetweenOrders,
);

/**
 * @swagger
 * /api/v1/orders/{orderId}/status:
 *   patch:
 *     tags: [Orders]
 *     summary: Update order status (admin)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: orderId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [newStatus]
 *             properties:
 *               newStatus:
 *                 type: string
 *                 enum: [processing, confirmed, shipped, delivered, cancelled]
 *               notes:
 *                 type: string
 *     responses:
 *       200:
 *         description: Status updated
 */
router.patch("/:orderId/status", orderController.updateOrderStatus);

/**
 * @swagger
 * /api/v1/orders/{orderId}/markPaid:
 *   patch:
 *     tags: [Orders]
 *     summary: Mark order as paid (admin)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: orderId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               notes:
 *                 type: string
 *     responses:
 *       200:
 *         description: Order marked as paid
 */
router.patch("/:orderId/markPaid", orderController.markOrderAsPaid);

/**
 * @swagger
 * /api/v1/orders/{orderId}/markDelivered:
 *   patch:
 *     tags: [Orders]
 *     summary: Mark order as delivered (admin)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: orderId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               notes:
 *                 type: string
 *     responses:
 *       200:
 *         description: Order marked as delivered
 */
router.patch("/:orderId/markDelivered", orderController.markOrderAsDelivered);

/**
 * @swagger
 * /api/v1/orders/{orderId}/markCancelled:
 *   patch:
 *     tags: [Orders]
 *     summary: Mark order as cancelled (admin)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: orderId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               notes:
 *                 type: string
 *     responses:
 *       200:
 *         description: Order marked as cancelled
 */
router.patch("/:orderId/markCancelled", orderController.markOrderAsCancelled);

/**
 * @swagger
 * /api/v1/orders/{orderId}/tracking:
 *   patch:
 *     tags: [Orders]
 *     summary: Add tracking info to order (admin)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: orderId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [trackingNumber, shippingProvider]
 *             properties:
 *               trackingNumber:
 *                 type: string
 *               shippingProvider:
 *                 type: string
 *     responses:
 *       200:
 *         description: Tracking info added
 */
router.patch("/:orderId/tracking", orderController.addTrackingInfo);

/**
 * @swagger
 * /api/v1/orders/{orderId}:
 *   delete:
 *     tags: [Orders]
 *     summary: Delete an order (admin)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: orderId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Order deleted
 */
router.delete("/:orderId", orderController.deleteOrder);

module.exports = router;
