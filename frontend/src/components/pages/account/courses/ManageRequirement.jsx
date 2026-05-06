import  { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form';
import { useParams } from 'react-router-dom';
import { API_URL, token } from '../../../common/Config';
import toast from 'react-hot-toast';
import { MdDragIndicator } from "react-icons/md";
import { BsPencilSquare } from "react-icons/bs";
import { FaTrashAlt } from "react-icons/fa";
import {Link} from "react-router-dom"; 
import Button from "react-bootstrap/Button";
import UpdateRequirement from './UpdateRequirement';
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";


const ManageRequirement = () => {
    const [loading, setLoading] = useState(false);
    const [requirements, setRequirements] = useState([]);
    const [requirementData, setRequirementData] = useState(null);
    const {handleSubmit, register, reset, formState : {errors}} = useForm();
    const params = useParams();

     const [showRequirement, setShowRequirement] = useState(false);
        const handleClose = () => setShowRequirement(false);
   const handleShow = (requirement) => {
  console.log("Opening edit modal for:", requirement);
  setRequirementData(requirement);  // must include `id`, `text`, `course_id`
  setShowRequirement(true);
};

 const handleDragEnd = (result) => {
    if (!result.destination) return;

    const reorderedItems = Array.from(requirements);
    const [movedItem] = reorderedItems.splice(result.source.index, 1);
    reorderedItems.splice(result.destination.index, 0, movedItem);

    setRequirements(reorderedItems);
    saveOrder(reorderedItems);
    };

    const saveOrder = async(UpdatedRequirements) => {
          await fetch(`${API_URL}/sort-requirements`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json`',
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({requirements: UpdatedRequirements})
        })
        .then(res => res.json())
        .then(result => {
             // console.log(result);
        setLoading(false);
        if(result.status == 200){
            toast.success(result.message);
        }
        else{
            toast.error("Failed to order");
        }

        });
    }

     const onSubmit = async(data) => {
        setLoading(true);
        const formData = {...data, course_id: params.id};
        // console.log(data);
          await fetch(`${API_URL}/requirements`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(formData)
        })
        .then(res => res.json())
        .then(result => {
             // console.log(result);
        setLoading(false);
        if(result.status == 200){
            setRequirements(prev => [...prev, result.data]);
            
            toast.success(result.message);
            reset();
        }
        else{
            toast.error("Failed to add outcome");
        }

        });
    }
     const fetchRequirement = async() => {
        await fetch(`${API_URL}/requirements?course_id=${params.id}`, {
            method : "GET",
            headers : {
                'Content-type' : 'application/json',
                'Accept' : 'application/json',
                'Authorization' : `Bearer ${token}`
            }
        }).then(res => res.json())
         
        .then(result => {
           console.log("Requirement data", result)
            if(result.status == 200){
                setRequirements(result.data);
            }else
            {
                toast.error("Oops! Something went wrong");
            }
        })
    } 
    
    const deleteRequirement = async(id) => {
      if(confirm("Are you sure to delete?"))
      await fetch(`${API_URL}/requirements/${id}`, {
        method : "DELETE",
        headers: {
          'Content-type' : "application/json",
          'Accept' : "application/json",
          'Authorization' : `Bearer ${token}`
        }
      }).then(res => res.json())
      .then(result => {
        setLoading(false)
        if(result.status == 200){
          const newRequirements = requirements.filter(req => req.id  != id)
          setRequirements(newRequirements);
          toast.success("Requirement deleted successfully");
        }
        else{
          toast.error("Failed to delete")
        }
      })
           
          
           }
    
    useEffect(() => {
        fetchRequirement();
    },[])      

  return (
    <>
        <div className='card border-0 shadow-lg mt-4'>
                    <div className='card-body p-4'>
                      <div className='d-flex'>
                             <h4 className='h5 border-bottom pb-3 mb-3'>Requirement 

                             </h4>
                      </div>
                     <form onSubmit={handleSubmit(onSubmit)} className='mb-3'>
                      <div className='mb-3'>
                        <input type="text"
                         className={`form-control ${errors.requirement ? 'is-invalid' : ''}`} 
                        placeholder='requirement'
                         {...register("requirement", 
                            { required: "Requirement is required" })}
                        />
                        {errors.requirement && <p className='text-danger'>{errors.requirement.message}</p>}
                      </div>
                        <button className='btn btn-primary' type='submit'>
                          {loading ? 'Saving...' : 'Save'}
                        </button>

                     </form>
                                  <DragDropContext onDragEnd={handleDragEnd} >
                         <Droppable droppableId="list">
                             {(provided) => (
                                 <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-2">
                                     {
                                     requirements.map((requirement, index) => (
                                             <Draggable key={requirement.id} draggableId={`${requirement.id}`} index={index}>
                     
                                             {(provided) => (
                                                 <div
                                                     ref={provided.innerRef}
                                                     {...provided.draggableProps}
                                                     {...provided.dragHandleProps}
                                                     className="mt-2 border bg-white shadow-lg  rounded">
                                                 <div className='card-body p-2 d-flex shadow-lg '>

                        <div> <MdDragIndicator /> </div>
                        <div className='d-flex justify-content-between w-100' >
                        <div className='ps-2'>
                            {requirement.text}
                           </div>
                           <div className='d-flex'>
                            <Link
                             onClick={(e) => {
                                  e.preventDefault(); 
                                  handleShow(requirement);
                                }}
                               className='text-primary me-2'
                              >
                             <BsPencilSquare />
                            </Link>
                            <Link  onClick={() => deleteRequirement(requirement.id)} className='text-primary me-2'>
                              <FaTrashAlt />
                            </Link>
                           </div>
                        </div>
                     </div>
                                                    
                                                 </div>
                                             )}
                                         </Draggable>
                                     ))}
                                     {provided.placeholder}
                                 </div>
                             )}
                         </Droppable>
                     </DragDropContext> 
                     
                     {
                        requirements && requirements.map(requirement => {
                            return(
                    <div key={`requirements-${requirement.id}`} className='card'> 
                     
                      </div>
                            )
                        })
                     }
                </div>
                </div>
              <UpdateRequirement 
              requirements = {requirements}
              setRequirements = {setRequirements}
              requirementData = {requirementData}
              handleClose = {handleClose}
              showRequirement = {showRequirement}
              />
    </>
  )
}

export default ManageRequirement