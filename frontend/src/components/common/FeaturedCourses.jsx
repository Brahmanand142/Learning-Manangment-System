import React, {useState, useEffect} from 'react'
import { API_URL, token } from './Config'
import Course from './Course';
const FeaturedCourses = () => {
    const [courses, setcourses] = useState([]);

    const fetchFeaturedCourses = async () => {
        await fetch(`${API_URL}/fetch-featured-courses`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        })
        .then(response => response.json())
        .then(res => {
            setcourses(res.data);
        });
    }

    useEffect(() => {
        fetchFeaturedCourses();
    }, []);

  return (
    <div>
      <section className="section-3 my-5">
        <div className="container">
          <div className="section-title py-3  mt-4">
            <h2 className="h3">
              Featured Courses
            </h2>
            <p>
              Discover courses designed
              to help you excel in your
              professional and personal
              growth.
            </p>
          </div>
          <div className="row gy-4">
            {
              courses && courses.map((course) => (
                <Course
                  course = {course}
                  key={course.id} 
                  customClasses="col-lg-3 col-md-6"
                />
              ))
            }
          </div>
        </div>
      </section>
    </div>
  );
};

export default FeaturedCourses;
