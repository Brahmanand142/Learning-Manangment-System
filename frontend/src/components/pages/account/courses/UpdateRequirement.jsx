 import { useState,useEffect} from 'react';
import { useForm } from 'react-hook-form';
import { API_URL, token } from '../../../common/Config';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import toast from 'react-hot-toast';

const UpdateRequirement = ({
 requirements,
  setRequirements,
  handleClose,
  showRequirement,
  requirementData
}) => {
  const [loading, setLoading] = useState(false);
  const { handleSubmit, register, formState: { errors }, reset } = useForm();

  // Submit handler
  const onSubmit = async (data) => {
    setLoading(true);
      if (!requirementData?.id) {
    toast.error("Requirement ID is missing!");
    return;
  }
    try {
    const res = await fetch(`${API_URL}/requirements/${requirementData.id}`, 
       {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data)
      });

      const result = await res.json();

      if (result.status == 200) {
        // Update local state
        const updatedRequirements = requirements.map(requirement => requirement.id == result.data.id ? 
            {...requirement, text : result.data.text} : requirement );
        setRequirements(updatedRequirements);
        toast.success(result.message || "Requirement updated successfully");
        handleClose(); // Close modal automatically after save
      } else {
        toast.error(result.message || "Something went wrong in else");
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };
  

useEffect(() => {
  if (requirementData) {
    reset({ requirement: requirementData.text || "" });
  }
}, [requirementData, reset]);

  return (
    <Modal
      size="lg"
      show={showRequirement}
      onHide={handleClose}
      onEntered={() => {
        // Reset the form AFTER modal is fully mounted
        if (requirementData) {
          reset({ requirement: requirementData.text });
        }
      }}
      backdrop="static"
      keyboard={false} // Optional: prevents accidental close
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <Modal.Header closeButton>
          <Modal.Title>Update Requirement</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="mb-3">
            <label className="form-label">Title</label>
            <input
              type="text"
              className={`form-control ${errors.requirement ? "is-invalid" : ""}`}
              placeholder="Title"
              {...register("requirement", { required: "Requirement is required" })}
            />
            {errors.requirement && <p className="text-danger">{errors.requirement.message}</p>}
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose} disabled={loading}>
            Cancel
          </Button>
          <Button variant="primary" type="submit" disabled={loading}>
            {loading ? "Saving..." : "Save"}
          </Button>
        </Modal.Footer>
      </form>
    </Modal>
  );
};

export default UpdateRequirement;