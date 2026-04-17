import mongoose from "mongoose";

const robotSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    variant: { type: String, default: "" },
    price: { type: String, required: true },
    catagory: { type: String, required: true },
    image: { type: String, default: "" },
    desc: { type: String, required: true },
  },
  { timestamps: true },
);

export default mongoose.model("Robot", robotSchema);
