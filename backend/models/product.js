import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  description: String,
  image: String,
  category: String,
  stock: Number,
   sizes: {
    type: [String],
    default: [ "","39","40","41","42","43"],
  },
});

const Product = mongoose.model("Product", productSchema);
export default Product;
