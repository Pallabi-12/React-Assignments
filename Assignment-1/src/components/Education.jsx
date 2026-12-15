import { GraduationCap, BookOpen, School } from 'lucide-react';
import './Education.css';

const educationData = [
{
  icon: GraduationCap,
  degree: 'Bachelor of Computer Applications (BCA)',
  year: 'Semester 7',
  description: 'Student ID: 231001102459 | CGPA: 8.12',
},
  {
    icon: BookOpen,
    degree: 'Class XII',
    year: '2023',
    description: 'Higher Secondary Education',
  },
  {
    icon: School,
    degree: 'Class X',
    year: '2021',
    description: 'Secondary Education',
  },
];

// Component 4: Education
function Education() {
  return (
    <section id="education" className="section">
      <p className="small-heading">MY ACADEMIC JOURNEY</p>
      <h2>
        My <span>Education</span>
      </h2>

      <div className="education-grid">
        {educationData.map((item, index) => (
          <div className="edu-card" key={index}>
            <div className="edu-number">0{index + 1}</div>

            <div className="edu-icon">
              <item.icon size={26} />
            </div>

            <h3 className="edu-degree">{item.degree}</h3>
            <p className="edu-year">{item.year}</p>
            <p className="edu-description">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Education;
