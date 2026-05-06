import { useState, useEffect } from 'react';
import Layout from '../../../common/Layout';
import UserSidebar from '../../../common/UserSidebar';
import { Link, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { API_URL, token } from '../../../common/Config';
import toast from 'react-hot-toast';
import ManageOutcome from './ManageOutcome';
import ManageRequirement from './ManageRequirement';
import ManageChapter from './ManageChapter';

const EditCourse = () => {
  const { handleSubmit, register, formState: { errors }, reset } = useForm();
  const params = useParams();
  const [loading, setLoading] = useState(false);   
  const [course, setCourse] = useState([]); 
//   const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [levels, setLevels] = useState([]);
  const [languages, setLanguages] = useState([]);

  // Fetch course data
 const fetchCourseDataEdit = async () => {
    setLoading(true);
  try {
    const response = await fetch(`${API_URL}/courses/${params.id}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    });

    const res = await response.json();
    console.log("COURSE DATA:", res);
    setLoading(false);

    if (res.status === "success" && res.course) {
      reset({
        title: res.course.title || '',
        category: res.course.category_id || '',
        level: res.course.level_id || '',
        language: res.course.language_id || '',
        description: res.course.description || '',
        sell_price: res.course.price || '',
        cross_price: res.course.cross_price || ''
      })
      setCourse(res.course);
     
      console.log("Set course data:", res.course);
    } else {
      toast.error("Failed to load course data");
    }
  } catch (error) {
    console.error(error);
    toast.error("Something went wrong while fetching course data");
  }
};

  // Fetch meta data (categories, levels, languages)
  const CourseMetaData = async () => {
    try {
      const response = await fetch(`${API_URL}/courses/meta-data`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      const res = await response.json();
      console.log("META DATA:", res);

      if (res.status === "success") {
        setCategories(res.categories);
        setLevels(res.levels);
        setLanguages(res.languages);
      } else {
        toast.error("Failed to load metadata");
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong while fetching metadata");
    }
  };

  useEffect(() => {
  const loadData = async () => {
    await CourseMetaData(); // wait for categories, levels, languages
    await fetchCourseDataEdit();     // now safe to reset the form
    };
    loadData();
  }, []);

    const onSubmit = async (data) => {

    try {
      const response = await fetch(`${API_URL}/courses/${params.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data) // data now has correct keys
      });

      const res = await response.json();
      if (res.status === '200') {
        toast.success(res.message || "Course updated successfully");
      } else if (res.status === '400') {
        // Handle validation errors
        for (let key in res.errors) {
          toast.error(res.errors[key][0]); // show the first error for each field
        }
      } else {
        toast.error(res.message || "Failed to edit course");
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong");
    }
  };
  const changeStatus = async (course) => {
    const status = (course.status == 1 ) ? 0 : 1;
    await fetch(`${API_URL}/change-course-status/${course.id}`, {
      method: 'POST',
      headers: {
        'Content-type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`  
      },
      body: JSON.stringify({ status : status })
    }).then(res => res.json())
    .then(res => {
      if(res.status == 200){
        toast.success(res.message);
        setCourse({...course, status: res.course.status}); // Update local state to reflect new status
      }
        else {toast.error(errors.message || "Failed to change course status");
      }
    });
  };

  return (
    <Layout>
      <section className='section-4'>
        <div className='container pb-5 pt-3'>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item"><Link to="/account">Account</Link></li>
              <li className="breadcrumb-item active" aria-current="page">Edit Course</li>
            </ol>
          </nav>
          <div className='row'>
            <div className='col-md-12 mt-5 mb-3'>
              <div className='d-flex justify-content-between'>
                <h2 className='h4 mb-0 pb-0'>Edit Course</h2>
                <div className='d-flex gap-2 mb-2'>
                 <Link
               className={`badge px-4 py-3 fs-6 fw-bold 
                    ${course.status == 1 ? 'bg-success' : 'bg-secondary'}`} 
                    style={{ cursor: 'pointer', borderRadius: '8px' }}
                  onClick={() => changeStatus(course)}>Publish</Link>
                  <Link to="/account/my-courses" className='btn btn-secondary'>Back</Link>
                </div>
              </div>
            </div>
            <div className='col-lg-3 account-sidebar'>
              <UserSidebar />
            </div>
            <div className='col-lg-9'>
              <div className='row'>
                <div className='col-md-7'>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className='card border-0 shadow-lg'>
                      <div className='card-body p-4'>
                        {/* Course Details */}
                        <h4 className='h5 border-bottom pb-3 mb-3'>Course Details</h4>
                        <div className='mb-3'>  
                          <label className='form-label'>Title</label>
                          <input
                            type="text"
                            {...register("title", { required: "Title is required" })}
                            className={`form-control ${errors.title ? "is-invalid" : ""}`}
                          />
                          {errors.title && <p className='text-danger'>{errors.title.message}</p>}
                        </div>
                        {/* Category */}
                        <div className='mb-3'>
                          <label className='form-label'>Category</label>
                          <select
                            {...register("category", { required: "Category is required" })}
                            className={`form-select ${errors.category ? "is-invalid" : ""}`}
                          >
                            <option value="">Select a category</option>
                            {categories.map(cat => (
                              <option key={cat.id} value={cat.id}>{cat.name}</option>
                            ))}
                          </select>
                          {errors.category && <p className='text-danger'>{errors.category.message}</p>}
                        </div>
                        {/* Level */}
                        <div className='mb-3'>
                          <label className='form-label'>Level</label>
                          <select
                            {...register("level", { required: "Level is required" })}
                            className={`form-select ${errors.level ? "is-invalid" : ""}`}
                          >
                            <option value="">Select a level</option>
                            {levels.map(level => (
                              <option key={level.id} value={level.id}>{level.name}</option>
                            ))}
                          </select>
                          {errors.level && <p className='text-danger'>{errors.level.message}</p>}
                        </div>
                        {/* Language */}
                        <div className='mb-3'>
                          <label className='form-label'>Language</label>
                          <select
                            {...register("language", { required: "Language is required" })}
                            className={`form-select ${errors.language ? "is-invalid" : ""}`}
                          >
                            <option value="">Select a language</option>
                            {languages.map(lang => (
                              <option key={lang.id} value={lang.id}>{lang.name}</option>
                            ))}
                          </select>
                          {errors.language && <p className='text-danger'>{errors.language.message}</p>}
                        </div>
                        {/* Description */}
                        <div className='mb-3'>
                          <label className='form-label'>Description</label>
                          <textarea
                            {...register("description", { required: "Description is required" })}
                            className={`form-control ${errors.description ? "is-invalid" : ""}`}
                            rows={5}
                          />
                          {errors.description && <p className='text-danger'>{errors.description.message}</p>}
                        </div>

                        {/* Pricing */}
                        <h4 className='h5 border-bottom pb-3 mb-3'>Pricing Details</h4>
                        <div className='mb-3'>
                          <label className='form-label'>Sell Price</label>
                          <input
                            type="text"
                            {...register("sell_price", { required: "Sell price is required" })}
                            className={`form-control ${errors["sell_price"] ? "is-invalid" : ""}`}
                          />
                          {errors["sell_price"] && <p className='text-danger'>{errors["sell_price"].message}</p>}
                        </div>
                        <div className='mb-3'>
                          <label className='form-label'>Cross Price</label>
                          <input
                            type="text"
                            {...register("cross_price", { required: "Cross price is required" })}
                            className={`form-control ${errors["cross_price"] ? "is-invalid" : ""}`}
                          />
                          {errors["cross_price"] && <p className='text-danger'>{errors["cross_price"].message}</p>}
                        </div>

                        <button className='btn btn-primary' type='submit' disabled={loading}>
                          {loading == false ? 'Update Course' : "Saving..."}
                        </button>
                      </div>
                    </div>
                  </form>
                 <ManageChapter course={course} params={params} />
                </div>
                    <ManageOutcome />
                    <ManageRequirement />
                    
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default EditCourse;