import React from 'react'
import { Link } from 'react-router-dom'

const EditCourse = ({ course, deleteCourse }) => {
     const getImageUrl = () => {
    if (!course.image) {
        return `https://picsum.photos/seed/${course.title}/600/400`;
    }

    return course.image;
};
    return (
        <div className="col-12 col-md-6 col-lg-4"> {/* Responsive: 1 on mobile, 2 on tablet, 3 on desktop */}
            <div className='card border-0 shadow-sm h-100'> {/* Added h-100 to make all cards equal height */}
                <div className='card-img-top' style={{ height: '200px', overflow: 'hidden' }}>
                   {
                    course.status == 1 &&  <span className='fw-bold badge bg-dark text-white position-absolute top-0 end-0 m-2'>Published  
                    </span>
                   }
                   {
                    course.status == 0 &&  <span className='fw-bold badge bg-light text-muted position-absolute top-0 end-0 m-2'>Draft  
                    </span>
                   }
                    <img 
                        src={getImageUrl()} 
                        alt={course.title} 
                        className='img-fluid w-100 h-100'
                        style={{ objectFit: 'cover' }}
                        onError={(e) => {
                            e.target.src = 'https://placehold.co/600x400?text=Course+Preview';
                        }}
                    />
                </div>
                <div className='card-body'>
                    <h5 className="card-title fw-bold">
                        {course.title}
                    </h5>
                    <div className="meta d-flex py-2 text-muted">
                        {course.level && (
                            <div className="level d-flex align-items-center">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-briefcase" viewBox="0 0 16 16">
                                    <path d="M6.5 1A1.5 1.5 0 0 0 5 2.5V3H1.5A1.5 1.5 0 0 0 0 4.5v8A1.5 1.5 0 0 0 1.5 14h13a1.5 1.5 0 0 0 1.5-1.5v-8A1.5 1.5 0 0 0 14.5 3H11v-.5A1.5 1.5 0 0 0 9.5 1zm0 1h3a.5.5 0 0 1 .5.5V3H6v-.5a.5.5 0 0 1 .5-.5m1.886 6.914L15 7.151V12.5a.5.5 0 0 1-.5.5h-13a.5.5 0 0 1-.5-.5V7.15l6.614 1.764a1.5 1.5 0 0 0 .772 0M1.5 4h13a.5.5 0 0 1 .5.5v1.616L8.129 7.948a.5.5 0 0 1-.258 0L1 6.116V4.5a.5.5 0 0 1 .5-.5"/>
                                </svg>
                                <span className="ps-2">{course.level.name}</span>
                            </div>
                        )}
                        <div className="student ps-3 d-flex align-items-center">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-people" viewBox="0 0 16 16">
                                <path d="M15 14s1 0 1-1-1-4-5-4-5 3-5 4 1 1 1 1zm-7.978-1L7 12.996c.001-.264.167-1.03.76-1.72C8.312 10.629 9.282 10 11 10c1.717 0 2.687.63 3.24 1.276.593.69.758 1.457.76 1.72l-.008.002-.014.002zM11 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4m3-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0M6.936 9.28a6 6 0 0 0-1.23-.247A7 7 0 0 0 5 9c-4 0-5 3-5 4q0 1 1 1h4.216A2.24 2.24 0 0 1 5 13c0-1.01.377-2.042 1.09-2.904.243-.294.526-.569.846-.816M4.92 10A5.5 5.5 0 0 0 4 13H1c0-.26.164-1.03.76-1.724.545-.636 1.492-1.256 3.16-1.275ZM1.5 5.5a3 3 0 1 1 6 0 3 3 0 0 1-6 0m3-2a2 2 0 1 0 0 4 2 2 0 0 0 0-4"/>
                            </svg>
                            <span className="ps-2">0</span>
                        </div>
                        <div className="rating ps-3 d-flex align-items-center">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="#ffc107" className="bi bi-star-fill" viewBox="0 0 16 16">
                                <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
                            </svg>
                            <span className="ps-2">0.0</span>
                        </div>
                    </div>
                </div>
                <div className="card-footer bg-white border-0 pb-3">
                    <Link to={`/account/courses/edit/${course.id}`} className="btn btn-primary px-4">Edit</Link>
                    <button className="btn btn-danger px-4 ms-2" onClick={() => deleteCourse(course.id)}>Delete</button>
                </div>
            </div>
        </div>
    );
};

export default EditCourse