import React from "react";

function StudentCard(props){
    return(
        <div>
            <h1>Student Card</h1>
            <h2>Name:{props.name}</h2>
            <h2>Department:{props.department}</h2>
            <h3>CGPA:{props.cgpa}</h3>
        </div>
    )
}

export default StudentCard;