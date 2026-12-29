import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      unique: true,
      trim: true,
      lowercase: true,
      required: true,
    },
    age: {
      type: Number,
      required: true,
      validate: Number.isInteger,
      min: 5,
      max: 50,
    },
    course: {
      type: String,
      trim: true,
      required: true,
    },
  },
  { timestamps: true },
);

const studentModel = mongoose.model("student", studentSchema);

export default studentModel;
