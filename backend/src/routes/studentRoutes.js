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
router.post("/delete-student", deleteStudent);
router.put("/update-student", updateStudent);
router.get("/student/:id", getStudent);
router.get("/students", getAllStudents);

export default router;
