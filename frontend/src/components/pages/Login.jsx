import React from 'react'
import Layout from '../common/Layout'
import { Link } from 'react-router-dom' 
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { API_URL } from '../common/Config'
import toast from 'react-hot-toast'
import { useContext } from 'react'
import { AuthContext } from '../context/Auth.jsx'

const Login = () => {
    const navigate = useNavigate()
    const { login } = useContext(AuthContext); // get login function from context
    const {handleSubmit, register, formState: {errors}} = useForm()

    const onSubmit = async (data) => {
    try {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(data)
        });

        const res = await response.json();
        console.log(res);

        if (res.status === 'success') {
            const userInfo = {
                name: res.name,
                email: res.email,
                id: res.id,
                token: res.access_token
            };

            localStorage.setItem('userInfoLms', JSON.stringify(userInfo));
            login(userInfo); // update context state

            toast.success("Login successful"); // cleaner than backend msg

            navigate('/account/dashboard');
        } else {
            toast.error(res.message || "Login failed");
        }

    } catch (error) {
        console.error(error);
        toast.error("Something went wrong");
    }
};
  return (
    <Layout>
      <div>
        <div className='container py-5 mt-5'>
            <div className='d-flex align-items-center justify-content-center'>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className='card border-0 shadow login'>
                        <div className='card-body p-4'>
                            <h3 className='border-bottom pb-3 mb-3'>Login</h3>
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
                            
                            <div className='d-flex justify-content-between align-items-center'>
                                <button className='btn btn-primary'>Login</button>
                                <Link to={`/account/register`} className='text-secondary'>Register Here</Link>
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

export default Login