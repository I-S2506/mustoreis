import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
      min:[0],
    },
    imageUrl: {
      type: String,
      required: true,
    },
    rating: {
      type:Number,
      required:true,
      default:0,
      min:[0],
      max:[5],
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Product", productSchema);