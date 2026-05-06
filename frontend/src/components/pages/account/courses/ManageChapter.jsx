import { useEffect, useReducer, useState } from 'react'
import { useForm } from 'react-hook-form';
import { API_URL,token } from '../../../common/Config';
import toast from 'react-hot-toast';
import {Link} from "react-router-dom"
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { MdDragIndicator } from "react-icons/md";
import { BsPencilSquare } from "react-icons/bs";
import { FaTrashAlt } from "react-icons/fa";
import Accordion from 'react-bootstrap/Accordion';
import UpdateChapter from './UpdateChapter';
import CreateLesson from './CreateLesson'
import { CiSquarePlus } from "react-icons/ci";
import { FaEdit } from "react-icons/fa";
import { RiDeleteBin5Line } from "react-icons/ri";
import LessonSort from './LessonSort';
import SortChapters from './SortChapters';
import { RiDragMove2Fill } from "react-icons/ri";



const ManageChapter = ({course, params}) => {
    const {register, reset, handleSubmit, formState:{errors} } = useForm();
    const [loading, setLoading] = useState(false);
    const [chapterData, setChapterData] = useState()
    const [lessonData, setLessonData] = useState([]);

    //Update Chapter model
    const [showchapter, setShowChapter] = useState(false);
    const handleClose = () => setShowChapter(false);
    const handleShow = (chapter) => {
        setShowChapter(true);
        setChapterData(chapter);
    }
    //Update Lesson model
    const [showLessonModal, setShowLessonModal] = useState(false);
    const handleCloseLessonModal = () => setShowLessonModal(false);
    const handleShowLessonModal = () => {
        setShowLessonModal(true);
    }
    //Sort Lesson model
    const [showLessonSortModal, setShowLessonSortModal] = useState(false);
    const handleCloseLessonSortModal = () => setShowLessonSortModal(false);
    const handleShowLessonSortModal = (lessons) => {
        setLessonData(lessons);
        setShowLessonSortModal(true);
    }
    //Sort Chapters model
    const [showChapterSortModal, setShowChapterSortModal] = useState(false);
    const handleCloseChapterSortModal = () => setShowChapterSortModal(false);
    const handleShowChapterSortModal = (chapters) => {
        setChapterData(chapters);
        setShowChapterSortModal(true);
    }

    const ChapterReducer = (state, action) => {
        switch (action.type){
            case "SET_CHAPTERS" :
                return action.payload;
            case "ADD_CHAPTERS" :
                return [...state, action.payload]
            case "UPDATE_CHAPTERS" :
                return state.map(chapter => {   
                    if(chapter.id === action.payload.id){
                        return action.payload;
                    }
                    return chapter;
                })
            case "DELETE_CHAPTERS" :
                return state.filter(chapter => chapter.id != action.payload)
            default:
                return state;
        }
    }   
    const [chapters, setChapters] = useReducer(ChapterReducer, []);
     
    const onSubmit = async(data) => {
        setLoading(true)
        const formData = {...data, course_id:params.id}
        await fetch(`${API_URL}/chapters`, {
            method:'POST',
            headers : {
                'Content-type' : 'application/json',
                'Accept' : 'application/json',
                'Authorization' : `Bearer ${token}`
            },
            body:JSON.stringify(formData)
        }).then(res => res.json())
        .then(result => {
            setLoading(false)
            if(result.status == 200)
            {
                toast.success(result.message || "Chapter added successfully")
                 setChapters({
            type: "ADD_CHAPTERS",
            payload: result.data });
                reset();
            }
            else {
                toast.error(result.message);
            }
        })
    }
        const deleteChapter = async(id) => {
            if(confirm("Are you sure to delete?")) {
                 await fetch(`${API_URL}/chapters/${id}`, {
                method : 'DELETE',
                headers : {
                    'Content-type' : 'application/json',
                    'Accept' : 'application/json',
                    'Authorization' : `Bearer ${token}`
                },
            }).then(res => res.json())
            .then(result => {
                setLoading(false)
                if(result.status == 200){
                    setChapters({type: "DELETE_CHAPTERS", payload: id});
                    toast.success(result.message);
                }
                else{
                    toast.error("failed to delete");
                }
            });
            }
           
        }

    const deleteLesson = async(id) => {
        if(confirm("Are you sure to delete?")) {
             await fetch(`${API_URL}/lessons/${id}`, {
                method : 'DELETE',
                headers : {
                    'Content-type' : 'application/json',
                    'Accept' : 'application/json',
                    'Authorization' : `Bearer ${token}`
                },
            }).then(res => res.json())
            .then(result => {
                setLoading(false)
                if(result.status == 200){
                   
                    toast.success(result.message);
                  
                }
                else{
                    toast.error("failed to delete");
                }
            });
            }
           
        }


("Chapters data", course);
   useEffect(() => {
    if (course.chapters) {
        setChapters({
            type: "SET_CHAPTERS",
            payload: course.chapters
        });
    }
}, [course]);

  return (
   <>
   
        <div className='card border-0 shadow-lg mt-4'>
                    <div className='card-body p-4 w-100'>
                      <div className='d-flex'>
                        <div className='d-flex justify-content-between w-100'>
                             <h4 className='h5 border-bottom pb-3 mb-3'>Chapters</h4>
                             <div>
                                <strong> 
                             <Link className='ms-2'
                             onClick={() => handleShowLessonModal()}
                             > <CiSquarePlus size={25} /> Add Lesson</Link>  </strong>
                             <strong> 
                             <Link className='ms-2'
                             onClick={() => handleShowChapterSortModal()}
                             > <RiDragMove2Fill />Sort Chapters</Link>  </strong>
                             </div>
                        </div>
                            
                      </div>
                     <form onSubmit={handleSubmit(onSubmit)} className='mb-3'>
                      <div className='mb-3'>
                        <input type="text"
                         className={`form-control ${errors.chapter ? 'is-invalid' : ''}`} 
                        placeholder='chapter'
                         {...register("chapter", 
                            { required: "chapter is required" })}
                        />
                        {errors.chapter && <p className='text-danger'>{errors.chapter.message}</p>}
                      </div>
                        <button className='btn btn-primary' type='submit'>
                          {loading ? 'Saving...' : 'Save'}
                        </button>

                     </form>
                        <Accordion defaultActiveKey="0">
                            {
                                chapters.map((chapter,index) => {
                                    return (
                                         <Accordion.Item eventKey={index}>
                                         <Accordion.Header>{chapter.title}</Accordion.Header>
                                         <Accordion.Body>
                                            <div className='row'>
                                                <div className='col-md-12'>
                                                    <button className='mb-2 btn bg-secondary btn-outline-primary' onClick={() => handleShowLessonSortModal(chapter.lessons)}>
                                                        Sort Lessons
                                                    </button>
                                                </div>
                                            </div>

                                            {
                                                chapter.lessons && chapter.lessons.map(lesson => {
                                                    return (
                                                        <div key={lesson.id} className='card shadow-lg px-3 py-2 rounded'>
                                                            <div className='row'>
                                                                <div className='col-md-7 '>
                                                                     <span>{lesson.title}</span>
                                                                </div>
                                                                <div className='col-md-5 text-end'>
                                                                    {
                                                                        lesson.duration > 0 &&  <small className='fw-bold text-muted me-2'>20 mins</small>
                                                                    }
                                                                    {
                                                                        lesson.is_preview && <span className='badge bg-success'>Preview</span>
                                                                    } 
                                                                  <Link to={`/account/courses/edit-lesson/${lesson.id}/${course.id}`} className='ms-2'> 
                                                                   <FaEdit /></Link>
                                                                  <Link  className='ms-2 text-danger' onClick={() => deleteLesson(lesson.id)}>  
                                                                  <RiDeleteBin5Line /></Link>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    )
                                                })
                                            }
                                            <div className='col-md-12 mt-3 '>
                                            <div className='d-flex'>
                                                <button onClick={() => handleShow(chapter)} className='btn btn-primary btn-sm ms-2'>Update Chapter</button>
                                                <button onClick={() => deleteChapter(chapter.id)} className='btn btn-danger btn-sm ms-2'>Delete Chapter</button>
                                            </div>
                                            </div>
                            
                                        </Accordion.Body>
                                     </Accordion.Item>
                                     
                                    )
                                })
                            }
                     </Accordion>

                    </div>
                  </div>
          
          <UpdateChapter 
           chapterData={chapterData}
           showChapter={showchapter}
           handleClose={handleClose}
           setChapters = {setChapters}
          />
          <CreateLesson 
           showLessonModal = {showLessonModal}
           handleCloseLessonModal = {handleCloseLessonModal}
           course = {course}
           chapters = {chapters}
           setChapters = {setChapters}
          />
          <LessonSort
          showLessonSortModal = {showLessonSortModal}
          handleCloseLessonSortModal = {handleCloseLessonSortModal}
          handleShowLessonSortModal = {handleShowLessonSortModal}
          lessonData = {lessonData}
          setChapters = {setChapters}
           />
         <SortChapters
          showChapterSortModal = {showChapterSortModal}
          handleCloseChapterSortModal = {handleCloseChapterSortModal}
          handleShowChapterSortModal = {handleShowChapterSortModal}
          chapterData = {chapterData}
          setChapters = {setChapters}
          course = {course}
          chapters = {chapters}
         />
    </>
  )
}

export default ManageChapter