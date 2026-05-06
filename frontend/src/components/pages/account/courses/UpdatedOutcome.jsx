 import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { useForm } from "react-hook-form";
import { API_URL, token } from "../../../common/Config";
import toast from "react-hot-toast";

const UpdatedOutcome = ({ showOutcome, handleClose, outcomes, setOutcomes, outcomeData }) => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [loading, setLoading] = useState(false);


  const onSubmit = async (data) => {
    setLoading(true);

    console.log("Submitting data:", { text: data.outcome });

    await fetch(`${API_URL}/outcomes/${outcomeData.id}`, {
      method: "PUT",
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`
      },
     body: JSON.stringify({
    outcome: data.outcome,
    course_id: outcomeData.course_id, // send the current course id
})
    })
      .then(res => res.json())
      .then(result => {
        setLoading(false);
        if (result.status == 200) {
            const updatedOutcomes = outcomes.map(outcome => outcome.id ==  result.data.id
                ? {...outcome, text:result.data.text} : outcome)
            setOutcomes(updatedOutcomes)
           toast.success(result.message);
        } else {
          toast.error("Failed to update outcome");
        }
      })
      .catch(err => {
        setLoading(false);
        console.error(err);
        toast.error("Something went wrong");
      });
  };
    useEffect(() => {
    if (outcomeData) {
      reset({ outcome: outcomeData.text });
    }
  }, [outcomeData, reset]);

  return (
    <Modal size="lg" show={showOutcome} onHide={handleClose}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Modal.Header closeButton>
          <Modal.Title>Update Outcome</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="mb-3">
            <label className="form-label">Title</label>
            <input
              type="text"
              className={`form-control ${errors.outcome ? "is-invalid" : ""}`}
              placeholder="Title"
              {...register("outcome"    , { required: "Outcome is required" })}
            
            />
            {errors.outcome && <p className="text-danger">{errors.outcome.message}</p>}
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="primary" type='submit' disabled={loading}>
            {loading == false ? "Save" : "Saving..."}
          </Button>
        </Modal.Footer>
      </form>
    </Modal>
  );
}

export default UpdatedOutcome;