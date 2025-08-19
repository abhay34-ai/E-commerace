import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: [false, "Password is required"],
    },
    cartData: {
      type: Object,
      default: {}, 
    }
  },
  {
    timestamps: true, 
    minimize:false,
  }
);

const User = mongoose.model("User", userSchema);

export default User;
