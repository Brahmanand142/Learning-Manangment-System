import React, { useEffect } from 'react'
import { useState } from 'react'
import { API_URL, token } from '../../common/Config';
import toast from 'react-hot-toast'
import Layout from '../../common/Layout'
import { Link } from 'react-router-dom'
import UserSidebar from '../../common/UserSidebar'
import EditCourse from '../../common/EditCourse'

const MyCourses = () => {
    const [courses, setCourses] = useState([]);
    const fetchCourses = async () => {
        await fetch(`${API_URL}/my-courses`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        })
        .then(res => res.json())
        .then(result => {
            if(result.status == 200) {
                toast.success(result.message);
                setCourses(result.courses);
            } else {
                toast.error("Failed to fetch courses");
            }
            
        });
    }
    const deleteCourse = async (id) => {
        if(window.confirm("Are you sure you want to delete this course?")) {
            await fetch(`${API_URL}/course/${id}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${token}`
                }
            })

            .then(res => res.json())
            .then(result => {
                if(result.status == 200) {
                    toast.success(result.message);
                    const newCourses = courses.filter(course => course.id !== id);
                    setCourses(newCourses);
                } else {
                    toast.error("Failed to delete course");
                }
            });
        }
    };

    useEffect(() => {
        fetchCourses();
    }, []);
  return (
    <Layout>
      <div>
         <section className='section-4'>
                <div className='container'>
                    <div className='row'>
                        <div className='col-md-12 mt-5 mb-3'>
                            <div className='d-flex justify-content-between align-items-center'>
                                <h2 className='h4 mb-0 pb-0'>My Courses</h2>
                                <Link to="/account/courses/create" className='btn btn-primary'>Create</Link>
                            </div>
                        </div>
                        <div className='col-lg-3 account-sidebar'>
                            <UserSidebar/>
                        </div>
                        <div className='col-lg-9'>
                            <div className='row gy-4'>
                               {
                                courses && courses.map((course) => (
                                     
                                        <EditCourse
                                        deleteCourse={deleteCourse}
                                         course={course}/>
                                   
                                ))
                               }
                                
                            </div>
                        </div>
                    </div>
                </div>
            </section>
      </div>
    </Layout>
    

  )
}

export default MyCourses