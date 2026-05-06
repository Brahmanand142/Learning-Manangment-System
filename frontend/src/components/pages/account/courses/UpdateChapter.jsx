 import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { useForm } from "react-hook-form";
import { API_URL, token } from "../../../common/Config";
import toast from "react-hot-toast";
 
const UpdateChapter = ({ chapterData,
           showChapter,
           handleClose ,
        setChapters
        }) => {

    const {handleSubmit, register, formState :{errors}, reset } = useForm();
    const [loading, setLoading] = useState(false)
    const onSubmit = async(data) => {
        await fetch(`${API_URL}/chapters/${chapterData.id}`, {
            method : 'PUT',
            headers : {
                'Content-type' : 'application/json',
                'Accept' : 'application/json',
                'Authorization' : `Bearer ${token}`
            },
            body:JSON.stringify(data)
        }).then(res => res.json())
        .then(result => {
            setLoading(false)
            if(result.status == 200){
                   setChapters({type: "UPDATE_CHAPTERS", payload:result.data});
                   toast.success(result.message);
            }
            else{
                toast.error("failed to update");
            }
        });
    }
    
    useEffect(() => {
        if(chapterData){
            reset({
                chapter:chapterData.title
            })
        }
    }, [chapterData])
  return (
         <Modal size="lg" show={showChapter} onHide={handleClose}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Modal.Header closeButton>
          <Modal.Title>Update Chapter</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="mb-3">
            <label className="form-label">Title</label>
            <input
              type="text"
              className={`form-control ${errors.chapter ? "is-invalid" : ""}`}
              placeholder="Title"
              {...register("chapter"    , { required: "chapter is required" })}
            
            />
            {errors.chapter && <p className="text-danger">{errors.chapter.message}</p>}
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

export default UpdateChapter