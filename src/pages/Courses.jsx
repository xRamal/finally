import React from 'react';
import './Courses.css';

const Courses = () => {
  const courseList = [
    { title: 'Web Development', desc: 'Learn HTML, CSS, JavaScript, and React.', image: '../assets/course1.jpg' },
    { title: 'Graphic Design', desc: 'Master Photoshop, Illustrator, and UI/UX.', image: '../assets/course2.jpg' },
    { title: 'Digital Marketing', desc: 'SEO, social media, and content strategy.', image: '../assets/course3.jpg' },
  ];

  return (
    <section className="courses">
      <div className="container">
        <h2 className="section-title">Our Courses</h2>
        <div className="course-grid">
          {courseList.map((course, index) => (
            <div className="course-card" key={index}>
              <img src={course.image} alt={course.title} />
              <h3>{course.title}</h3>
              <p>{course.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;