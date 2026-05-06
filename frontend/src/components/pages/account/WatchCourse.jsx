import React, {useState, useEffect} from 'react'
import Layout from '../../common/Layout'
import { Accordion, ProgressBar } from 'react-bootstrap'
import { IoMdCheckmarkCircleOutline } from 'react-icons/io'
import { MdSlowMotionVideo } from 'react-icons/md'
import { useParams } from 'react-router-dom'
import { API_URL, token } from '../../common/Config'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'
import ReactPlayer from 'react-player';


const WatchCourse = () => {
    const [course, setCourse] = useState()
    const [activeLesson, setActiveLesson] = useState(null);
    const params = useParams();

    const fetchCourse = async() => {
        await fetch(`${API_URL}/enroll/${params.id}`, {
            method : 'GET',
            headers : {
                'Content-type' : 'application/json',
                'Accept' : 'application/json',
                'Authorization' : `Bearer ${token}`
            },
        }).then((res) => res.json())
        .then((result) => {
            if(result.status == 200)
                {
                    setCourse(result.data);
                    setActiveLesson(result.activeLesson);
                    console.log("datas", result)
                }  else{
                    toast.error("Something went wrong");
                }
        })
    }
    const showLesson = async(lesson) => {
        setActiveLesson(lesson)
        const data = {
            course_id : params.id,
            chapter_id : lesson.chapter_id,
            lesson_id : lesson.id
        }
        await fetch(`${API_URL}/save-activity`, {
            method : 'POST',
            headers : {
                'Content-type' : 'application/json',
                'Accept' : 'application/json',
                'Authorization' : `Bearer ${token}`
            },
            body : JSON.stringify(data)
        }).then((res) => res.json())
        .then((result) => {
            if(result.status == 200){
                console.log("User activity saved successfully")
            }else{
                toast.error("Somethinf went wrong")
            }
        })
    }
    useEffect(() => {
        fetchCourse();
    }, [])
  return (
    <Layout>
       { course && 
        <section className='section-5'>
                <div className='container'>
                <div className='row'>
                    <div className='col-md-8'>
                        {
                            activeLesson && activeLesson && 
                            <>
                            <div className='video'>
                              <h2> </h2>
                       { activeLesson.video_url && ( 
                        <ReactPlayer
                                    width='80%'
                                    height='400px'
                                    controls
                                    config = {{
                                        file:{
                                            attributes : {
                                                controlsList : 'nodownload'
                                            }
                                        }
                                    }}
                                 src = {activeLesson.video_url} />
                                )}
                        </div>
                        <div className='meta-content'>
                            <div className='d-flex justify-content-between align-items-center border-bottom pb-2 mb-3 pt-1'>
                                <h3 className='pt-2'>{activeLesson.title}</h3>
                                <div>
                                    <a href="" className='btn btn-primary px-3'>
                                        Mark as complete <IoMdCheckmarkCircleOutline size={20} /> </a>
                                </div>
                            </div>
                            <div dangerouslySetInnerHTML={{__html: activeLesson.description}}>
                             </div>
                        </div>
                            </>
                        }
                    </div>
                    <div className='col-md-4'>
                        <div className='card rounded-0'>
                            <div className='card-body'>
                                <div className='h6'>
                                    <strong>{course.title}</strong>
                                </div>  
                                <div className='py-2'>
                                    <ProgressBar now={50} />
                                    <div className='pt-2'>
                                        0% complete
                                    </div>
                                </div>
                                <Accordion flush>
                                    {
                                        course && course.chapters.map(chapter => {
                                            return (
                                        <Accordion.Item eventKey={chapter.id}>
                                        <Accordion.Header>{chapter.title}</Accordion.Header>
                                        <Accordion.Body className='pt-2 pb-0 ps-0'>
                                            <ul className='lessons mb-0'>
                                                {
                                                    chapter.lessons && chapter.lessons.map(lesson => {
                                                        return(
                                                            <li className='pb-2'>
                                                    <Link onClick={() =>showLesson(lesson)}>
                                                        <MdSlowMotionVideo size={20} /> {lesson.title}
                                                    </Link>
                                                </li>
                                                        )
                                                    })
                                                }
                                            </ul>
                                        </Accordion.Body>
                                    </Accordion.Item>
                                            )
                                        })
                                    }
                                </Accordion>                            
                            </div>
                        </div>
                    </div>
                </div>
                </div>
            </section>}
      </Layout>
  )
}

export default WatchCourse