import { useState } from "react";

interface Course {
  id: number;
  name: string;
  grade: string;
}

const gradePoints: { [key: string]: number } = {
  A: 4.0,
  "B+": 3.5,
  B: 3.0,
  "C+": 2.5,
  C: 2.0,
  "D+": 1.5,
  D: 1.0,
  F: 0.0,
};

const gradeOptions = ["A", "B+", "B", "C+", "C", "D+", "D", "F", "W"];

function CourseComponent() {
  const [courseName, setCourseName] = useState<string>("");
  const [grade, setGrade] = useState<string>("A");
  const [courses, setCourses] = useState<Course[]>([]);
  const [gpa, setGpa] = useState<number | null>(null);

  const addCourse = () => {
    if (courseName.trim() === "") return;

    const newCourse: Course = {
      id: Date.now(),
      name: courseName,
      grade: grade,
    };

    setCourses([...courses, newCourse]);
    setCourseName("");
    setGrade("A");
    setGpa(null);
  };

  const deleteCourse = (id: number) => {
    setCourses(courses.filter((course) => course.id !== id));
    setGpa(null);
  };

  const calculateGpa = () => {
    const coursesForGpa = courses.filter((course) => course.grade !== "W");

    if (coursesForGpa.length === 0) {
      setGpa(0);
      return;
    }

    const totalPoints = coursesForGpa.reduce((sum, course) => {
      return sum + (gradePoints[course.grade] || 0);
    }, 0);

    const resultGpa = totalPoints / coursesForGpa.length;
    setGpa(resultGpa);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>GPA Calculator</h1>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          value={courseName}
          onChange={(e) => setCourseName(e.target.value)}
          placeholder="ชื่อวิชา"
          style={{ marginRight: "10px", padding: "8px" }}
        />
        <select
          value={grade}
          onChange={(e) => setGrade(e.target.value)}
          style={{ marginRight: "10px", padding: "8px" }}
        >
          {gradeOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <button onClick={addCourse} style={{ padding: "8px" }}>
          เพิ่มรายวิชา
        </button>
      </div>

      <h3>รายวิชาทั้งหมด</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {courses.map((course) => (
          <li
            key={course.id}
            style={{
              margin: "10px 0",
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "5px",
              color: course.grade === "F" ? "red" : "black",
              fontWeight: course.grade === "F" ? "bold" : "normal",
            }}
          >
            {course.name} - เกรด: {course.grade}
            <button
              onClick={() => deleteCourse(course.id)}
              style={{ marginLeft: "15px", color: "red", cursor: "pointer" }}
            >
              ลบ
            </button>
          </li>
        ))}
      </ul>

      <div style={{ marginTop: "30px" }}>
        <button onClick={calculateGpa} style={{ padding: "10px 15px" }}>
          คำนวณ GPA
        </button>
        {gpa !== null && (
          <h2 style={{ marginTop: "20px" }}>
            Your GPA is: {gpa.toFixed(2)}
          </h2>
        )}
      </div>
    </div>
  );
}

export default CourseComponent;