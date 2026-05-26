import mongoose from "mongoose";

const CartSchema =
  new mongoose.Schema({
    productId: Number,

    title: String,

    image: String,

    price: Number,

    quantity: Number,
  });

export default
  mongoose.models.Cart ||
  mongoose.model(
    "Cart",
    CartSchema
  );