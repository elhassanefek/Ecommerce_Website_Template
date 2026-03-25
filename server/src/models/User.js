const crypto = require("crypto");
const mongoose = require("mongoose");
const validator = require("validator");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please tell us your name!"],
      trim: true,
      maxlength: [50, "Name cannot be more than 50 characters"],
    },
    username: {
      type: String,
      unique: true,
      sparse: true, // Allows multiple null values
      trim: true,
      minlength: [3, "Username must be at least 3 characters"],
      maxlength: [20, "Username cannot be more than 20 characters"],
      validate: {
        validator: function (v) {
          // Only validate if username is provided
          if (!v) return true;
          return /^[a-zA-Z0-9_]+$/.test(v);
        },
        message: "Username can only contain letters, numbers, and underscores",
      },
    },
    email: {
      type: String,
      required: [true, "Please provide your email"],
      unique: true,
      lowercase: true,
      validate: [validator.isEmail, "Please provide a valid email"],
    },
    phone: {
      type: String,
      // required: function () {
      //   return this.role === "seller" && !this.isGuest;
      // },
      // validate: {
      //   validator: function (v) {
      //     if (!v && this.role !== "seller") return true;
      //     return /^[\+]?[0-9]{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/.test(
      //       v
      //     );
      //   },
      //   message: "Please provide a valid phone number",
      // },
    },
    photo: String,
    role: {
      type: String,
      enum: {
        values: ["user", "seller", "admin", "guest"],
        message: "Role must be either user, seller, admin, or guest",
      },
      default: "user",
    },
    // Seller-specific fields
    businessName: {
      type: String,
      // required: function () {
      //   return this.role === "seller" && !this.isGuest;
      // },
      trim: true,
      maxlength: [100, "Business name cannot be more than 100 characters"],
    },
    businessAddress: {
      type: String,
      trim: true,
      maxlength: [200, "Business address cannot be more than 200 characters"],
    },
    businessVerified: {
      type: Boolean,
      default: false,
      select: function () {
        return this.role === "seller";
      },
    },
    // Account status
    accountStatus: {
      type: String,
      enum: ["pending", "active", "suspended", "rejected"],
      default: function () {
        return this.role === "seller" ? "pending" : "active";
      },
    },
    isGuest: {
      type: Boolean,
      default: false,
      select: false,
    },
    password: {
      type: String,
      minlength: [8, "Password must be at least 8 characters"],
      select: false,
      required: function () {
        return !this.isGuest;
      },
    },
    passwordConfirm: {
      type: String,
      required: function () {
        return !this.isGuest && this.isModified("password");
      },
      validate: {
        validator: function (el) {
          if (this.isGuest) return true;
          return el === this.password;
        },
        message: "Passwords are not the same!",
      },
    },
    passwordChangedAt: Date,
    passwordResetToken: String,
    passwordResetExpires: Date,
    // Email verification
    emailVerified: {
      type: Boolean,
      default: false,
    },
    emailVerificationToken: String,
    emailVerificationExpires: Date,
    active: {
      type: Boolean,
      default: true,
      select: false,
    },
    // Timestamps
    createdAt: {
      type: Date,
      default: Date.now,
    },
    lastLogin: Date,
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: function (doc, ret) {
        delete ret.password;
        delete ret.passwordConfirm;
        delete ret.__v;
        return ret;
      },
    },
    toObject: { virtuals: true },
  },
);

// Indexes for better performance

userSchema.index({ sparse: true });
userSchema.index({ role: 1 });
userSchema.index({ accountStatus: 1 });

// Virtual for checking if user is a verified seller
userSchema.virtual("isVerifiedSeller").get(function () {
  return (
    this.role === "seller" &&
    this.businessVerified &&
    this.accountStatus === "active"
  );
});

userSchema.pre("save", async function (next) {
  if (this.isGuest) return next();

  if (!this.isModified("password")) return next();

  this.password = await bcrypt.hash(this.password, 12);
  this.passwordConfirm = undefined;
  next();
});

userSchema.pre("save", function (next) {
  if (this.isGuest) return next();

  if (!this.isModified("password") || this.isNew) return next();

  this.passwordChangedAt = Date.now() - 1000;
  next();
});

// Only find active users (excluding soft deleted)
userSchema.pre(/^find/, function (next) {
  this.find({ active: { $ne: false } });
  next();
});

// Update last login
userSchema.methods.updateLastLogin = function () {
  this.lastLogin = new Date();
  return this.save({ validateBeforeSave: false });
};

// Check password validity
userSchema.methods.correctPassword = async function (
  candidatePassword,
  userPassword,
) {
  if (this.isGuest) return false;
  return await bcrypt.compare(candidatePassword, userPassword);
};

userSchema.methods.changedPasswordAfter = function (JWTTimestamp) {
  if (this.isGuest) return false;

  if (this.passwordChangedAt) {
    const changedTimestamp = parseInt(
      this.passwordChangedAt.getTime() / 1000,
      10,
    );
    return JWTTimestamp < changedTimestamp;
  }
  return false;
};

userSchema.methods.createPasswordResetToken = function () {
  if (this.isGuest) return null;

  const resetToken = crypto.randomBytes(32).toString("hex");
  this.passwordResetToken = crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex");
  this.passwordResetExpires = Date.now() + 10 * 60 * 1000;

  return resetToken;
};

// Email verification token
userSchema.methods.createEmailVerificationToken = function () {
  const verificationToken = crypto.randomBytes(32).toString("hex");
  this.emailVerificationToken = crypto
    .createHash("sha256")
    .update(verificationToken)
    .digest("hex");
  this.emailVerificationExpires = Date.now() + 24 * 60 * 60 * 1000; // 24 hours

  return verificationToken;
};

// Check if user can perform seller actions
userSchema.methods.canSell = function () {
  return (
    this.role === "seller" &&
    this.accountStatus === "active" &&
    this.businessVerified &&
    this.emailVerified
  );
};

const User = mongoose.model("User", userSchema);

module.exports = User;
