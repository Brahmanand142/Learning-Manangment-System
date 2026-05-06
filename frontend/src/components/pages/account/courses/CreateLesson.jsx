 import {  useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { useForm } from "react-hook-form";
import { API_URL, token } from "../../../common/Config";
import toast from "react-hot-toast";

const CreateLesson = ({showLessonModal, handleCloseLessonModal,  chapters}) => {
    const {register, handleSubmit, formState:{errors}, reset} = useForm()
    const [loading, setLoading] = useState(false)
    
    const onSubmit = async(data) => {
        setLoading(true)
        await fetch(`${API_URL}/lessons`, {
            method : 'POST',
            headers : {
                'Content-type' : 'application/json',
                'Accept' : 'application/json',
                'Authorization' : `Bearer ${token}`
            },
            body:JSON.stringify(data)
        }).then(res => res.json())
        .then(result => {
            setLoading(false)
          if(result.status == 200 || result.status == 201)
              {
                toast.success(result.message);
                reset({
                    chapter_id: "",
                    lesson : "",
                    status : 1
                });
                handleCloseLessonModal();
            }
            else{
                toast.error("something went wrong");
            }
        })
    }
  return (
    <Modal size="lg" show={showLessonModal} onHide={handleCloseLessonModal}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Modal.Header closeButton>
          <Modal.Title>Create Lesson</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="mb-3">
            <label className="form-label">Chapter</label>
            <select 
              type="text"
              className={`form-select ${errors.chapter_id ? "is-invalid" : ""}`}
              placeholder="Title"
              {...register("chapter_id", { required: "Please select a chapter" })}
            >
                <option value="">Select a chapter</option>
                {
                    chapters && chapters.map(chapter => {
                        return (
                            <option value={chapter.id}>{chapter.title}</option>
                        )
                    })
                }
            </select>
            {errors.chapter && <p className="text-danger">{errors.chapter.message}</p>}
             </div>
            <div className='mb-3'>
                <label htmlFor="">Lesson </label>
                        <input type="text"
                         className={`form-control ${errors.lesson ? 'is-invalid' : ''}`} 
                        placeholder='lesson'
                         {...register("lesson", 
                            { required: "lesson is required" })}
                        />
                        {errors.lesson && <p className='text-danger'>{errors.lesson.message}</p>}
          </div>
          <div className="mb-3">
            <label htmlFor="" className="form-label">Status</label>
            <select  {...register("status", 
                        { required : "status field is required" })
                } 
                className="form-control "> 
                <option value="1" selected>Active</option>
                <option value="0">Block</option>
            </select>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="primary" type='submit' disabled={loading}>
            {loading == false ? "Save" : "Saving..."}
          </Button>
        </Modal.Footer>
      </form>
    </Modal>
  )
}

export default CreateLesson