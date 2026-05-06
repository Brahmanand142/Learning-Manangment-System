import React from 'react'
import Layout from '../common/Layout'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { API_URL } from '../common/Config'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'

const Register = () => {
    const {handleSubmit, register,  formState:{errors}, setError} = useForm();
    const navigate = useNavigate();
   const onSubmit = async (data) => {
    try {
        const response = await fetch(`${API_URL}/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok) {
            // ✅ store token
            localStorage.setItem('token', result.access_token);

            // ✅ show success
            toast.success(result.message);

            // ✅ redirect
            navigate('/account/login');

        } else {
            setError('email', {
                type: 'server',
                message: result.message || 'Something went wrong'
            });
        }

    } catch (err) {
        console.error(err);
        setError('email', {
            type: 'server',
            message: 'Server error. Try again.'
        });
    }
};
  return (
    <Layout >
    <div>
       <div className='container py-5 mt-5'>
            <div className='d-flex align-items-center justify-content-center'>
                <form onSubmit={handleSubmit(onSubmit)} >
                    <div className='card border-0 shadow register'>
                        <div className='card-body p-4'>
                            <h3 className='border-bottom pb-3 mb-3'>Register</h3>

                            <div className='mb-3'>
                                <label className='form-label' htmlFor="name">Name</label>
                                <input 
                                {...register('name', 
                                    {required: 'Name is required'})}                                    
                                type="text" 
                                className={`form-control ${errors.name ? 'is-invalid' : ''}`} 
                                placeholder='Name'
                                />    
                                 {
                                    errors.name && <div className='invalid-feedback'>{errors.name.message}</div>
                                }                           
                            </div>


                            <div className='mb-3'>
                                <label className='form-label' htmlFor="email">Email</label>
                                <input 
                                {...register('email',
                                     {required: 'Email is required',
                                    pattern: {
                                    value: /^\S+@\S+$/i,
                                    message: 'Invalid email address'
                                }}
                            )}
                                type="text" className={`form-control ${errors.email ? 'is-invalid' : ''}`} 
                                placeholder='Email' />
                                {
                                    errors.email && <div className='invalid-feedback'>{errors.email.message}</div>
                                }
                            </div>

                            <div className='mb-3'>
                                <label className='form-label' htmlFor="password">Password</label>
                                <input 
                                {...register('password',
                                     {required: 'Password is required',
                                    minLength: {
                                        value: 6,
                                        message: 'Password must be at least 6 characters'
                                    },
                                    maxLength: {
                                        value: 20,
                                        message: 'Password must be less than 20 characters'
                                    },
                                    pattern: {
                                        value: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/,
                                        message: 'Password must contain at least one letter and one number'
                                    }
                                })}

                                type="password" 
                                className={`form-control ${errors.password ? 'is-invalid' : ''}`} 
                                placeholder='Password'
                                 />  
                                   {
                                     errors.password && <div className='invalid-feedback'>{errors.password.message}</div>
                                }                              
                            </div>

                            <div>
                                <button className='btn btn-primary w-100'>Register</button>
                            </div>

                            <div className='d-flex justify-content-center py-3'>
                                Already have account? &nbsp;<Link className='text-secondary' to={`/account/login`}> Login</Link>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    </div>
    </Layout>
  )
}

export default Register