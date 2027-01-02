import studentModel from "../model/studentModel.js";

async function addStudent(req, res) {
  try {
    const { name, email, age, course } = req.body;

    if (!name || !email || !age || !course) {
      return res.status(400).send({
        success: false,
        message: "All fields are required",
      });
    }

    const student = await studentModel.findOne({ email: email });

    if (student) {
      return res.status(400).send({
        success: false,
        message: "Email Already registered",
      });
    }

    const newStudent = new studentModel({
      name,
      email,
      age,
      course,
    });

    const studentData = await newStudent.save();

    return res.send({
      success: true,
      message: "Student Added Successfully...",
      data: studentData,
    });
  } catch (err) {
    console.log("ERROR : ", err.message);

    return res.status(500).send({
      success: false,
      message: "Something went wrong!!!",
    });
  }
}

async function deleteStudent(req, res) {
  const { id } = req.params;

  const deletedStudent = await studentModel.findByIdAndDelete(id);

  return res.send({
    success: true,
    message: "Student Deleted Successfully...",
    data: deletedStudent,
  });
}

async function getStudent(req, res) {
  const { id } = req.params;

  const student = await studentModel.findById(id);

  return res.send({
    success: true,
    message: "Student Fetch Successfully...",
    data: student,
  });
}

async function getAllStudents(req, res) {
  const allStudents = await studentModel.find();

  return res.send({
    success: true,
    message: "All Students Fetch Successfully...",
    data: allStudents,
  });
}

async function updateStudent(req, res) {
  const { id } = req.params;
  const { name, email, age, course } = req.body;
  const updatedStudent = await studentModel.findByIdAndUpdate(id, {
    name,
    email,
    age,
    course,
  });

  return res.send({
    success: true,
    message: "Student Updated Successfully...",
    data: updatedStudent,
  });
}

export { addStudent, deleteStudent, getAllStudents, getStudent, updateStudent };
