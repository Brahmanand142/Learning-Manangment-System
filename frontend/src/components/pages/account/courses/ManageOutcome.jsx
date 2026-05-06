import React from 'react'
import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react'
import {  useForm } from 'react-hook-form'
import { API_URL, token } from '../../../common/Config';
import toast from 'react-hot-toast';
import { MdDragIndicator } from "react-icons/md";
import { BsPencilSquare } from "react-icons/bs";
import { FaTrashAlt } from "react-icons/fa";
import UpdatedOutcome from './UpdatedOutcome';
import {Link} from "react-router-dom"
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";



const ManageOutcome = () => {
     
    const [loading, setLoading] = useState(false);
    const [outcomes, setOutcomes] = useState([]);
    const [outcomeData, setOutcomeData] = useState();
    const {register, handleSubmit, formState:{errors}, reset} = useForm();
    const params = useParams();
    const [showOutcome, setShowOutcome] = useState(false);
    const handleClose = () => setShowOutcome(false);
    const handleShow = (outcome) => {
        setShowOutcome(true);
        setOutcomeData(outcome);
    }
   
    const handleDragEnd = (result) => {
    if (!result.destination) return;

    const reorderedItems = Array.from(outcomes);
    const [movedItem] = reorderedItems.splice(result.source.index, 1);
    reorderedItems.splice(result.destination.index, 0, movedItem);

    setOutcomes(reorderedItems);
    saveOrder(reorderedItems);
    };

    const saveOrder =async(updatedOutcome) => {
          await fetch(`${API_URL}/sort-outcomes`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({outcomes: updatedOutcome})
        })
        .then(res => res.json())
        .then(result => {
             // console.log(result);
        setLoading(false);
        if(result.status == 200){
            toast.success(result.message);
        }
        else{
            toast.error("Failed to add outcome");
        }

        });
    }

    //This is for adding outcome to the course. 
    const onSubmit = async(data) => {
        setLoading(true);
        const formData = {...data, course_id: params.id};
        // console.log(data);
          await fetch(`${API_URL}/outcomes`, {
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
            toast.success(result.message);
            setOutcomes(prev => [...prev, result.data]);
            reset();
        }
        else{
            toast.error("Failed to add outcome");
        }

        });

    }

      //This function will be used to fetch the outcomes of the course. 
        const fetchOutcomes = async() => {
            await fetch(`${API_URL}/outcomes?course_id=${params.id}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${token}`
                }
            })
            .then(res => res.json())
            .then(result => {
                // console.log(result);
                if(result.status == 200){
                     
                    setOutcomes(result.data);
                    // setOutcomes(result.data);
                }
                else{
                    toast.error("Failed to fetch outcomes");
                }
            })
        }
        const deleteOutcome = async (id) => {
            if(confirm("Are you sure to delete?"))
           {
           await fetch(`${API_URL}/outcomes/${id}`, { 
                method : 'DELETE',
                headers : {
                    'Content-type' : 'application/json',
                    'Accept' : 'applicaton/json',
                    'Authorization' : `Bearer ${token}`
                }
            }).then(res => res.json())
            .then(result => {
                if(result.status == 200){
                    const newOutcomes = outcomes.filter(outcome => outcome.id != id)
                    setOutcomes(newOutcomes)
                    toast.success("Outcome deleted successfully")
                }
                else{
                    toast.error("failed to delte");
                }
            })
           }
        }
        useEffect(() => {
            fetchOutcomes();
        }, []);
        
  return (
    <>
     <div className='col-md-5'>
                  <div className='card border-0 shadow-lg'>
                    <div className='card-body p-4 w-100'>
                      <div className='d-flex'>
                             <h4 className='h5 border-bottom pb-3 mb-3'>Outcome</h4>
                      </div>
                     <form onSubmit={handleSubmit(onSubmit)} className='mb-3'>
                      <div className='mb-3'>
                        <input type="text"
                         className={`form-control ${errors.outcome ? 'is-invalid' : ''}`} 
                        placeholder='Outcome'
                         {...register("outcome", 
                            { required: "Outcome is required" })}
                        />
                        {errors.outcome && <p className='text-danger'>{errors.outcome.message}</p>}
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
                                    outcomes.map((outcome, index) => (
                        <Draggable key={outcome.id} draggableId={`${outcome.id}`} index={index}>

                                     {(provided) => (
                             <div
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                                className="mt-2 border px-3 py-2 bg-white shadow-lg  rounded">
                                      <div className='card-body p-2 d-flex shadow-lg '>
                        <div> <MdDragIndicator /> </div>
                        <div className='d-flex justify-content-between w-100' >
                        <div className='ps-2'>
                            {outcome.text}
                           </div>
                           <div className='d-flex'>
                            <Link
                                 
                                 onClick={(e) => {
                                   e.preventDefault(); 
                                   handleShow(outcome);
                                 }}
                                 className='text-primary me-2'
                            >
                                <BsPencilSquare />
                            </Link>
                            <Link  onClick={() => deleteOutcome(outcome.id)} className='text-primary me-2'>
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
                        outcomes && outcomes.map(outcome => {
                            return(
                    <div key={`outcome-${outcome.id}`} className='card'> 
                      
                      </div>
                            )
                        })
                     }
                    
                    </div>
                  </div>
             </div>
          
          <UpdatedOutcome 
           outcomeData={outcomeData}
           showOutcome={showOutcome}
           handleClose={handleClose}
           outcomes = {outcomes}
           setOutcomes= {setOutcomes}
          />
    </>
  )
}

export default ManageOutcome