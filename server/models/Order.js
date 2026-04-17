import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    robotId: { type: mongoose.Schema.Types.ObjectId, ref: "Robot" },
    robotName: { type: String, required: true },
    price: { type: String, required: true },
    status: { type: String, default: "Pending" },
    customerName: { type: String },
    customerEmail: { type: String },
  },
  { timestamps: true },
);

export default mongoose.model("Order", orderSchema);
