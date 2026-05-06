import React from 'react'
import Layout from '../../../common/Layout'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import UserSidebar from '../../../common/UserSidebar'
import { API_URL, token } from '../../../common/Config'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../../../context/Auth.jsx'

const CreateCourse = () => {
    const {handleSubmit, register, formState:{errors}} = useForm(); 
    const navigate = useNavigate();
     const onSubmit = async (data) => {
    try {
        const response = await fetch(`${API_URL}/courses`, {
            method: 'POST', // Adjust the endpoint as needed
            headers: {
                'Content-Type': 'application/json', // Ensure the backend expects JSON
                'Accept': 'application/json',    // Adjust if your backend expects a different format
                'Authorization' : `Bearer ${token}` // Include token if available
            },
            body: JSON.stringify(data) // Convert form data to JSON string
        });

        const res = await response.json();
        console.log(res);

        if (res.status === '200') {
             navigate('/account/courses/edit/' + res.data.id);
             
            toast.success(res.message || "Course created successfully");
        } else {
            toast.error(errors.message || "Failed to create course");
        }

    } catch (error) {
        console.error(error);
        toast.error("Something went wrong");
    }
};
  return (
    <div>
        <Layout>
            <h1>Create Course</h1>
            	<section className='section-4'>
             <div className='container pb-5 pt-3'>
				<nav aria-label="breadcrumb">
					<ol className="breadcrumb">
						<li className="breadcrumb-item"><Link to="/account">Account</Link></li>
						<li className="breadcrumb-item active" aria-current="page">Create Course</li>
					</ol>
				</nav>
                <div className='row'>
                    <div className='col-md-12 mt-5 mb-3'>
                        <div className='d-flex justify-content-between'>
                            <h2 className='h4 mb-0 pb-0'>Create Course</h2>
                        </div>
                    </div>
                    <div className='col-lg-3 account-sidebar'>
                        <UserSidebar/>
                    </div>
                    <div className='col-lg-9'>
                        <div className='row'>
                           <form onSubmit={handleSubmit(onSubmit)}>
                                <div className='card border-0 shadow-lg'> 
                                    <div className='card-body p-4'>
                                        <div className='mb-3'>
                                            <label htmlFor="">Title</label>
                                            <input type="text"
                                            {...register("title", 
                                                {required: "Title is required"})  }
                                            className= {`form-control ${errors.title ? "is-invalid" : ""}`}
                                            placeholder='title' />
                                            {errors.title && <p className='text-danger'>{errors.title.message}</p>}
                                        </div>
                                        <button className='btn btn-primary'>Continue</button>
                                    </div>
                                </div>
                           </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        </Layout>
    </div>
  )
}

export default CreateCourse