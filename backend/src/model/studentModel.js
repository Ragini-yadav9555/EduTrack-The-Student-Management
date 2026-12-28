import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({});

const studentModel = mongoose.model("student", studentSchema);

export default studentModel;
