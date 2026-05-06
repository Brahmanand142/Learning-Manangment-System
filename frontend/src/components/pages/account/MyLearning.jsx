import React, {useState, useEffect} from 'react'
import Layout from '../../common/Layout'
import CourseEnrolled from '../../common/CourseEnrolled'
import UserSidebar from '../../common/UserSidebar'
import { API_URL, token } from '../../common/Config'
import toast from 'react-hot-toast'

const MyLearning = () => {
    const [enrollments, setEnrollments] = useState();
    const fetchEnrollments = async() => {
        await fetch(`${API_URL}/enrollments`, {
            method : 'GET',
            headers : {
                'Content-type' : 'application/json',
                'Accept' : 'application.json',
                'Authorization' : `Bearer ${token}`
            },
        })
        .then(res => res.json())
        .then(result =>{
            if(result.status == 200){
                setEnrollments(result.data);
            }else{
                toast.error("Something went wrong");
            }
    })
    }
    useEffect(() => {
        fetchEnrollments();
    },[])

  return (
    <Layout>
      <div>
         <section className='section-4'>
                <div className='container'>
                    <div className='row'>
                        <div className='d-flex justify-content-between  mt-5 mb-3'>
                            <h2 className='h4 mb-0 pb-0'>My Learning</h2>
                            {/* <a href="#" className='btn btn-primary'>Create</a> */}
                        </div>
                        <div className='col-lg-3 account-sidebar'>
                           <UserSidebar/>
                        </div>
                        <div className='col-lg-9'>
                            <div className='row gy-4'>
                             { 
                             enrollments && enrollments.map(enroll => {
                                return (
                                     <CourseEnrolled 
                                     enroll= {enroll}
                                     key={enroll.id}
                                     customClasses="col-lg-4"
                                     />   
                                )
                             })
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

export default MyLearning