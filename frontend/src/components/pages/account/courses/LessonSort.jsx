import React, { useState, useEffect} from 'react'
import Modal from "react-bootstrap/Modal";
import { API_URL, token } from '../../../common/Config';
import toast from 'react-hot-toast';
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

const LessonSort = ({ showLessonSortModal, handleCloseLessonSortModal, lessonData, setChapters }) => {
    const [lessons, setLessons] = useState([]);


       const saveOrder =async(updatedLessons) => {
          await fetch(`${API_URL}/sort-lessons`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({lessons: updatedLessons})
        })
        .then(res => res.json())
        .then(result => {
        if(result.status == 200){
            setChapters({type : "UPDATE_CHAPTERS", payload: result.chapter});
            toast.success(result.message);
        }
        else{
            toast.error("Failed to sort lesson");
        }

        });
    }

    const handleDragEnd = (result) => {
    if (!result.destination) return;

    const reorderedItems = Array.from(lessons);
    const [movedItem] = reorderedItems.splice(result.source.index, 1);
    reorderedItems.splice(result.destination.index, 0, movedItem);

    setLessons(reorderedItems);
    saveOrder(reorderedItems);
};

    useEffect(() => {
        if(lessonData){
            setLessons(lessonData);
        }
    }, [lessonData])
  return (
     <Modal size="lg" show={showLessonSortModal} onHide={handleCloseLessonSortModal}>
        <Modal.Header closeButton>
          <Modal.Title>Sort Lessons</Modal.Title>
        </Modal.Header>
        <Modal.Body>
            <DragDropContext onDragEnd={handleDragEnd} >
            <Droppable droppableId="list">
                {(provided) => (
                    <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-2">
                        {
                        lessons.map((lesson, index) => (
                                <Draggable key={lesson.id} draggableId={`${lesson.id}`} index={index}>

                                {(provided) => (
                                    <div
                                        ref={provided.innerRef}
                                        {...provided.draggableProps}
                                        {...provided.dragHandleProps}
                                        className="mt-2 border px-3 py-2 bg-white shadow-lg  rounded"
                                    >
                                        {lesson.title}
                                    </div>
                                )}
                            </Draggable>
                        ))}
                        {provided.placeholder}
                    </div>
                )}
            </Droppable>
        </DragDropContext> 
        </Modal.Body>
        <Modal.Footer>
        </Modal.Footer>
    </Modal>
  )
}

export default LessonSort