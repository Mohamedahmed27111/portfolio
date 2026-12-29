import styles from "./Skills.module.scss";

const groups = [
  {
    title: "Frontend",
    skills: ["React.js", "Next.js", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS", "SCSS", "Responsive design"],
  },
  {
    title: "Backend",
    skills: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "PostgreSQL",
      "SQL",
      "Firebase Firestore",
      "RESTful API design",
      "JWT authentication",
      "Payment gateway integration",
      "Database schema design",
      "Server-side rendering",
    ],
  },
  { title: "CS fundamentals", skills: ["OOP", "Data structures", "Algorithms"] },
  { title: "Tools and workflow", skills: ["Git", "GitHub", "Vercel", "CI/CD", "Postman", "Jest (testing)", "Agile/Scrum"] },
  { title: "Computer vision", skills: ["Python", "YOLOv9", "OpenCV", "PaddleOCR", "EasyOCR"] },
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <h2 className="h2" data-reveal="head">Skills</h2>
        <div className={styles.table}>
          {groups.map((g) => (
            <div key={g.title} className={styles.row} data-reveal="up">
              <h3 className={styles.title}>{g.title}</h3>
              <ul className={styles.list}>
                {g.skills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
