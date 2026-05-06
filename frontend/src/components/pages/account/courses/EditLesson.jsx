import React, { useEffect, useState, useRef, useMemo } from 'react'
import Layout from '../../../common/Layout';
import UserSidebar from '../../../common/UserSidebar';
import { useForm } from 'react-hook-form';
import { API_URL, token } from '../../../common/Config';
import { useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import JoditEditor from 'jodit-react';
import LessonVideo from './LessonVideo';
import { Link } from 'react-router-dom';  

const EditLesson = ({placeholder}) => {
    const {register, handleSubmit, formState :{ errors }, reset }= useForm();
    const params = useParams();
    const [chapters, setChapters] = useState();
    const [lesson, setLesson] = useState([]);
    const [loading, setLoading] = useState(false);
    const [checked, setChecked] = useState(false);

      const editor = useRef(null);
  const [content, setContent] = useState('');

  const config = useMemo(() => ({
      readonly: false, // all options from https://xdsoft.net/jodit/docs/,
      placeholder: placeholder || 'Start typings...'
    }),
    [placeholder]
  );

    const onSubmit = async (data) => {
      setLoading(true);
        data.description = content;
      // console.log("form data", data);
        await fetch(`${API_URL}/lessons/${params.id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body : JSON.stringify(data)
        })
        .then(res => res.json())
        .then(result => {
          setLoading(false);
        if(result.status == 200){
            toast.success(result.message);
        }
        else{
            toast.error("something went wrong");
        }
    } )    
  }
     const fetchChapter = async() => {
          await fetch(`${API_URL}/chapters?course_id=${params.courseId}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`
            },
        })
        .then(res => res.json())
        .then(result => {
        if(result.status == 200){
            setChapters(result.data);
        }
        else{
            toast.error("something went wrong");
        }
        });

    }
     const fetchLesson = async() => {
          await fetch(`${API_URL}/lessons/${params.id}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`
            },
        })
        .then(res => res.json())
        .then(result => {
        if(result.status == 200){
          console.log("lesson data", result.data);
            setLesson(result.data);
            reset({
              lesson : result.data.title,
              chapter_id : result.data.chapter_id,
              duration : result.data.duration,
              status : result.data.status,
            })
            setContent(result.data.description);
            setChecked(result.data.is_free == 1 ? true : false);
        }
        else{
            toast.error("something went wrong");
        }
        });

    }
    useEffect(() => {
        fetchChapter();
        fetchLesson();
    },[])
  return (
    <>
         <Layout>
      <section className='section-4'>
        <div className='container pb-5 pt-3'>
          <div className='row'>
            <div className='col-md-12 mt-5 mb-3'>
              <div className='d-flex justify-content-between'>
                <h2 className='h4 mb-0 pb-0'>Edit Lesson</h2>
                <Link to={`/account/courses/edit/${params.courseId}`} className='btn btn-dark'>
                  Back to Lessons
                </Link>
              </div>
            </div>
            <div className='col-lg-3 account-sidebar'>
              <UserSidebar />
            </div>
            <div className='col-lg-9'>
              <div className='row'>
                <div className='col-md-8'>
                     <form onSubmit={handleSubmit(onSubmit)}>
                    <div className='card border-0 shadow-lg'>
                      <div className='card-body p-4'>
                        {/* Chapter Details */}
                        <h4 className='h5 border-bottom pb-3 mb-3'>Basic Information</h4>
                         <div className='mb-3'>
                            <label htmlFor="" className='form-label'>Title</label>    
                            <input type="text" className={`form-control ${errors.lesson ? "is-invalid" : ""}`}
                             placeholder='Title'
                            {
                                ...register("lesson", {required : "Title is required"})
                            } />  
                             {errors.lesson && <p className='text-danger'>{errors.lesson.message}</p>}      
                        </div>

                        <div className='mb-3'>
                            <label htmlFor="">Chapter</label>
                            <select
                            {
                              ...register("chapter_id", {required : "Chapter is required"})
                            }
                              className={`form-control ${errors.chapter_id ? "is-invalid" : ""}`}
                              defaultValue="">
                                <option value="">Select a Chapter</option>
                                {
                                    chapters && chapters.map(chapter => {
                                        return (
                                            <option
                                            key= {chapter.id}
                                             value={chapter.id}>{chapter.title}</option>
                                        )
                                    })
                                }
                            </select>
                            {errors.chapter_id && <p className='text-danger'>{errors.chapter_id.message}</p>}
                        </div>

                         <div className='mb-3'>
                            <label htmlFor="" className='form-label'>Duration (Mins)</label>    
                            <input type="number" className='form-control' placeholder='Duration'
                            {
                                ...register("duration", {required : "duration is required"})
                            } />  
                             {errors.duration && <p className='text-danger'>{errors.duration.message}</p>}  
                        </div>

                        <div className='mb-3'>
                            <label htmlFor="">Description</label>
                              <JoditEditor
                                 ref={editor}
                                 value={content}
                                 config={config}
                                 tabIndex={1}
                                 onChange={(newContent) => setContent(newContent)}
                                />
   
                        </div>
                        <div className='mb-3'>
                          <label htmlFor="" className='form-label'>Status</label>
                          <select 
                          {
                            ...register("status", {required : "Status is required"})
                          }
                          className="form-select" id="">
                              {errors.status && <p className='text-danger'>{errors.status.message}</p>}  
                            <option value="1">Active</option>
                            <option value="0" selected >Block</option>
                          </select>
                        </div>
                        <div className='d-flex'>
                          <input 
                          {
                            ...register("is_free")
                          }
                          type="checkbox" className='fomr-check-input' id='freeLesson'
                          value="1" 
                          checked={checked}
                          onChange={(e) => setChecked(e.target.checked)}
                          />
                            {errors.is_free && <p className='text-danger'>{errors.is_free.message}</p>}  
                          <label className='form-check-label ms-2' htmlFor="freeLesson" >Free Lesson</label>
                        </div>
                        <button className='btn btn-primary mt-3'  disabled={loading}>
                         {loading ? "Saving..." : "Update Course"}
                      </button>
                        </div>
                     </div>
                     </form>
                </div>
                <div className='col-md-4'> 
                  <LessonVideo lesson={lesson} />
                </div>
              </div>  
                </div>

             </div>
         </div>
        </section>
        </Layout>
    </>
  )
}

export default EditLesson