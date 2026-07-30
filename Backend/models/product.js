import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    image: {
      type: String, // store image URL or path
      required: true,
      trim: true,
    },
    stock: {
      type: Number, // available quantity
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// ✅ Safe export pattern
const Product = mongoose.models.Product || mongoose.model("Product", productSchema);
export default Product;


