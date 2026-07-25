const path = require("path");
const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Ecommerce API",
      version: "1.0.0",
      description:
        "Full-featured ecommerce REST API with products, orders, users, reviews, cart, and analytics.",
      contact: { name: "API Support" },
    },
    servers: [
      { url: "http://localhost:5000", description: "Development" },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
      schemas: {
        User: {
          type: "object",
          properties: {
            _id: { type: "string", example: "507f1f77bcf86cd799439011" },
            name: { type: "string", example: "John Doe" },
            email: { type: "string", format: "email", example: "john@example.com" },
            role: { type: "string", enum: ["user", "seller", "admin", "guest"], example: "user" },
            phone: { type: "string" },
            photo: { type: "string" },
            isGuest: { type: "boolean" },
            active: { type: "boolean" },
            createdAt: { type: "string", format: "date-time" },
          },
        },
        Product: {
          type: "object",
          properties: {
            _id: { type: "string" },
            name: { type: "string", example: "Wireless Headphones" },
            slug: { type: "string" },
            description: { type: "string" },
            shortDescription: { type: "string" },
            brand: { type: "string", example: "Sony" },
            category: { type: "string", example: "Electronics" },
            tags: { type: "array", items: { type: "string" } },
            basePrice: { type: "number", example: 99.99 },
            salePrice: { type: "number", example: 79.99 },
            stock: { type: "integer", example: 50 },
            images: { type: "array", items: { type: "string" } },
            thumbnail: { type: "string" },
            ratingsAverage: { type: "number" },
            ratingsQuantity: { type: "integer" },
            isFeatured: { type: "boolean" },
            isActive: { type: "boolean" },
            status: { type: "string", enum: ["draft", "active", "inactive", "archived"] },
            variants: {
              type: "array",
              items: { $ref: "#/components/schemas/ProductVariant" },
            },
            createdAt: { type: "string", format: "date-time" },
          },
        },
        ProductVariant: {
          type: "object",
          properties: {
            _id: { type: "string" },
            name: { type: "string" },
            sku: { type: "string" },
            color: { type: "string" },
            size: { type: "string" },
            price: { type: "number" },
            salePrice: { type: "number" },
            stock: { type: "integer" },
            images: { type: "array", items: { type: "string" } },
            isActive: { type: "boolean" },
          },
        },
        Order: {
          type: "object",
          properties: {
            _id: { type: "string" },
            user: { type: "string", nullable: true },
            isGuest: { type: "boolean" },
            guestEmail: { type: "string" },
            orderItems: {
              type: "array",
              items: { $ref: "#/components/schemas/OrderItem" },
            },
            shippingAddress: { $ref: "#/components/schemas/ShippingAddress" },
            paymentMethod: { type: "string", enum: ["cash", "paypal", "stripe", "card"] },
            paymentStatus: { type: "string", enum: ["pending", "paid", "failed"] },
            status: { type: "string", enum: ["processing", "confirmed", "shipped", "delivered", "cancelled"] },
            totalAmount: { type: "number" },
            isPaid: { type: "boolean" },
            paidAt: { type: "string", format: "date-time" },
            isDelivered: { type: "boolean" },
            deliveredAt: { type: "string", format: "date-time" },
            isCancelled: { type: "boolean" },
            cancelledAt: { type: "string", format: "date-time" },
            trackingNumber: { type: "string" },
            notes: { type: "string" },
            createdAt: { type: "string", format: "date-time" },
          },
        },
        OrderItem: {
          type: "object",
          properties: {
            product: { type: "string" },
            name: { type: "string" },
            quantity: { type: "integer" },
            price: { type: "number" },
            image: { type: "string" },
          },
        },
        ShippingAddress: {
          type: "object",
          properties: {
            fullName: { type: "string" },
            phone: { type: "string" },
            country: { type: "string" },
            city: { type: "string" },
            street: { type: "string" },
            postalCode: { type: "string" },
            notes: { type: "string" },
          },
        },
        Review: {
          type: "object",
          properties: {
            _id: { type: "string" },
            rating: { type: "integer", minimum: 1, maximum: 5 },
            comment: { type: "string" },
            product: { type: "string" },
            user: { type: "string" },
            order: { type: "string" },
            guestEmail: { type: "string" },
            createdAt: { type: "string", format: "date-time" },
          },
        },
        Cart: {
          type: "object",
          properties: {
            _id: { type: "string" },
            user: { type: "string", nullable: true },
            isGuest: { type: "boolean" },
            guestEmail: { type: "string" },
            items: {
              type: "array",
              items: { $ref: "#/components/schemas/CartItem" },
            },
            subtotal: { type: "number" },
            shippingCost: { type: "number" },
            totalAmount: { type: "number" },
            paymentMethod: { type: "string", enum: ["cash", "paypal", "stripe", "card"] },
          },
        },
        CartItem: {
          type: "object",
          properties: {
            _id: { type: "string" },
            product: { type: "string" },
            name: { type: "string" },
            quantity: { type: "integer" },
            price: { type: "number" },
            image: { type: "string" },
            variant: { type: "object" },
          },
        },
        Success: {
          type: "object",
          properties: {
            status: { type: "string", example: "success" },
          },
        },
        Error: {
          type: "object",
          properties: {
            status: { type: "string", example: "error" },
            message: { type: "string" },
          },
        },
        Pagination: {
          type: "object",
          properties: {
            total: { type: "integer" },
            totalPages: { type: "integer" },
            currentPage: { type: "integer" },
            hasNextPage: { type: "boolean" },
            hasPreviousPage: { type: "boolean" },
          },
        },
      },
    },
    security: [{ bearerAuth: [] }],
  },
  apis: [
    path.join(__dirname, "../routes/userRoutes.js"),
    path.join(__dirname, "../routes/productRoutes.js"),
    path.join(__dirname, "../routes/orderRoutes.js"),
    path.join(__dirname, "../routes/reviewRoutes.js"),
    path.join(__dirname, "../routes/cartRoutes.js"),
    path.join(__dirname, "../routes/customerRoutes.js"),
  ],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
