import React from 'react'
 

const NotFound = ({ text }) => {
  return (
<div className="col-12">
    <div className="card border-0 shadow-sm py-5 text-center">
        
        <div className="mb-3">
            <i className="bi bi-search" style={{ fontSize: "40px", color: "#6c757d" }}></i>
        </div>

        <h4 className="fw-semibold mb-2">
            {text ? text : "No Courses Found"}
        </h4>

        <p className="text-muted mb-4">
            We couldn't find anything matching your filters. Try adjusting your search.
        </p>
 
    </div>
</div>
  )
}

export default NotFound