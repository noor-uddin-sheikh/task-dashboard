import React from "react"

function TaskItems(props){   
    console.log("Task data:", props.task)

    return(
        <div className="border p-3 rounded-md shadow flex justify-between items-center">  
            
            <div>
                <h4 className="font-bold">{props.task.title}</h4> 
                <p style={{fontSize:"12px", color:"gray"}}>{props.task.description}</p> 
                
               
                <span className={
                    props.task.status=="Completed" ? "bg-green-300 px-1" :
                    props.task.status=="In Progress" ? "bg-blue-300 px-1" : 
                    "bg-yellow-300 px-1"
                }>
                    {props.task.status}
                </span>

                <p className="text-xs">Due Date is: {props.task.dueDate}</p>
            </div>

            <div>
                <button onClick={()=>props.onEdit(props.task)} style={{color:"blue", marginRight:"5px"}}>Edit Task</button>
                <button onClick={()=>props.onDelete(props.task.id)} className="text-red-400 underline">Delete</button>
            </div>
        </div>
    )
}

export default TaskItems


