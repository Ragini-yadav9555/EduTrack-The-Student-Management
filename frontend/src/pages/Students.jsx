import styles from "./Students.module.css";
import { Search } from "lucide-react";
import api from "../api/Api.jsx";
import { useEffect, useState } from "react";
function Students() {
  const [data, setData] = useState({
    name: "",
    email: "",
    age: "",
    course: "",
  });

  const [students, setStudents] = useState([]);
  const [updateInp, setUpdateInp] = useState({
    name: "",
    email: "",
    age: "",
    course: "",
  });
  const [updateStudent, setUpdateStudent] = useState(-1);

  function handleChange(e) {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  }

  async function handleAddStudent(e) {
    e.preventDefault();
    try {
      const response = await api.post("/add-student", data);
      console.log(response);
      allStudents();
      alert("Student Added Successfully...");
      setData({
        name: "",
        email: "",
        age: "",
        course: "",
      });
    } catch (err) {
      alert(err.response.data.message);
    }
  }

  async function allStudents() {
    try {
      const response = await api.get("/all-students");
      setStudents(response.data.data);
    } catch (err) {
      console.log("ERROR: ", err.message);
    }
  }

  async function handleDelete(index) {
    try {
      const id = students[index]._id;
      await api.delete(`/delete-student/${id}`);
      allStudents();
      alert("Student Deleted Successfully...");
    } catch (err) {
      console.log("ERROR: ", err.message);
    }
  }

  function handleInp(e) {
    setUpdateInp({
      ...updateInp,
      [e.target.name]: e.target.value,
    });
  }

  function handleUpadte(index) {
    setUpdateStudent(index);
    setUpdateInp({
      name: students[index].name,
      email: students[index].email,
      age: students[index].age,
      course: students[index].course,
    });
  }

  async function handleUpdateSave() {
    try {
      const id = students[updateStudent]._id;
      const response = await api.put(`/update-student/${id}`, updateInp);
      allStudents();
      alert("Student Updated Successfully...");
      setUpdateStudent(-1);
    } catch (err) {
      console.log("ERROR: ", err.message);
    }
  }
  useEffect(() => {
    allStudents();
  }, []);

  return (
    <>
      <div className={styles.outer}>
        <h1 className={styles.main}>Student Management System</h1>
      </div>
      <div className={styles.add}>
        <h1 className={styles.addStudent}>Add Student</h1>
        <div className={styles.field}>
          <form onSubmit={handleAddStudent}>
            <input
              type="text"
              name="name"
              value={data.name}
              placeholder="Name"
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              value={data.email}
              placeholder="Email"
              onChange={handleChange}
              required
            />
            <input
              type="number"
              name="age"
              value={data.age}
              placeholder="Age"
              onChange={handleChange}
              required
            />
            <select
              name="course"
              className={styles.fieldSelect}
              value={data.course}
              onChange={handleChange}
              required
            >
              <option value="">Course</option>
              <option value="B.Tech">B.Tech</option>
              <option value="M.Tech">M.Tech</option>
              <option value="BCA">BCA</option>
              <option value="MCA">MCA</option>
            </select>
            <button type="submit">Add</button>
          </form>
        </div>
      </div>
      <div className={styles.search}>
        <div className={styles.search_icon}>
          <Search className={styles.icon} />
          <input type="text" placeholder="Search by name..." />
        </div>
        <div className={styles.select}>
          <select name="course">
            <option value="">All Courses</option>
            <option value="B.Tech">B.Tech</option>
            <option value="M.Tech">M.Tech</option>
            <option value="BCA">BCA</option>
            <option value="MCA">MCA</option>
          </select>
        </div>
      </div>
      <div className={styles.data}>
        <table className={styles.table}>
          <thead>
            <tr className={styles.row}>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th>Course</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, index) => {
              return (
                <tr key={student._id}>
                  <td>
                    {updateStudent == index ? (
                      <input
                        className={styles.inpUpdate}
                        name="name"
                        onChange={handleInp}
                        type="text"
                      />
                    ) : (
                      student.name
                    )}
                  </td>
                  <td>
                    {updateStudent == index ? (
                      <input
                        className={styles.inpUpdate}
                        onChange={handleInp}
                        type="email"
                        name="email"
                      />
                    ) : (
                      student.email
                    )}
                  </td>

                  <td>
                    {updateStudent == index ? (
                      <input
                        className={styles.inpUpdate}
                        onChange={handleInp}
                        type="number"
                        name="age"
                      />
                    ) : (
                      student.age
                    )}{" "}
                  </td>
                  <td>
                    {" "}
                    {updateStudent == index ? (
                      <select
                        className={styles.fieldSelect}
                        name="course"
                        onChange={handleInp}
                      >
                        <option value="">Course</option>
                        <option value="B.Tech">B.Tech</option>
                        <option value="M.Tech">M.Tech</option>
                        <option value="BCA">BCA</option>
                        <option value="MCA">MCA</option>
                      </select>
                    ) : (
                      student.course
                    )}
                  </td>
                  <td>
                    {updateStudent == index ? (
                      <button
                        onClick={handleUpdateSave}
                        className={styles.save}
                      >
                        Save
                      </button>
                    ) : (
                      <>
                        <button
                          type="submit"
                          onClick={() => handleUpadte(index)}
                          className={styles.edit}
                          value={updateStudent}
                        >
                          Edit
                        </button>
                        <button
                          type="submit"
                          onClick={() => handleDelete(index)}
                          className={styles.delete}
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default Students;
