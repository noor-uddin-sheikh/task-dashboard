import React from "react";
import TaskItems from "./TaskItems"; 

function TaskList(props) {
    const taskss = props.tasks;  
    const editfn = props.onEdit;
    const deletefn = props.onDelete;

    if (taskss && taskss.length === 0) {
        return (
            <div>
                <p>No tasks found!</p>
            </div>
        );
    }

    return (
        <React.Fragment>
            <div className="flex flex-col gap-3">
                {
                    taskss.map((t, i) => {
                        return (
                            <TaskItems 
                                key={t.id ? t.id : i}  
                                task={t}
                                onEdit={editfn}
                                onDelete={deletefn}
                            />
                        )
                    })
                }
            </div>
        </React.Fragment>
    )
}

export default TaskList;
