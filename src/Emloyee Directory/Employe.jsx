import React,{useState} from 'react';

function Employee() {
    const [employees,SetEmployees] = useState([
        {id:1,name:"Arun"},
        {id:2,name:"Priya"},
        {id:3,name:"Rahlu"}
    ])
  return (
    <div>
      {employees.map((emp)=>(
        <h3 key = {emp.id}>
        ID:{emp.id}-Name:{emp.name}
        </h3>
      ))}
    </div>
  );
}

export default Employee;
