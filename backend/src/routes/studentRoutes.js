import express from "express";
import {
  addStudent,
  deleteStudent,
  getStudent,
  getAllStudents,
  updateStudent,
} from "../controllers/studentController.js";
const router = express.Router();

router.post("/add-student", addStudent);
router.delete("/delete-student/:id", deleteStudent);
router.put("/update-student/:id", updateStudent);
router.get("/student/:id", getStudent);
router.get("/all-students", getAllStudents);

export default router;
