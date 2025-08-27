import React, { useState } from "react";
import TaskList from "../components/TaskList";
import TaskForm from "../components/TaskModal";
import tasksData from "../data/tasks.json";

function Tasks() {
    const [taskItems, setTaskItems] = useState(tasksData);
    const [selectedTask, setSelectedTask] = useState();
    const [formOpen, setFormOpen] = useState(false);
    const [searchValue, setSearchValue] = useState("");
    const [filterValue, setFilterValue] = useState("All");

    const saveTask = (newTask) => {
        if (newTask.id !== undefined) {
            let updated = taskItems.map((i) => {
                if (i.id === newTask.id) {
                    return newTask
                }
                return i
            })
            setTaskItems(updated)
        } else {
            setTaskItems([...taskItems, { ...newTask, id: Date.now() }])
        }
        setFormOpen(false)
    }

    const deleteTask = (deleteId) => {
        let remaining = taskItems.filter((t) => {
            return t.id !== deleteId
        })
        setTaskItems(remaining)
    }

    const visibleTasks = taskItems.filter((tsk) => {
        return (
            tsk.title.toLowerCase().includes(searchValue.toLowerCase()) &&
            (filterValue === "All" || tsk.status === filterValue)
        )
    })

    return (
        <div className="p-6 flex-1">
            <div className="flex justify-between items-center mb-4">
                <input
                    className="border p-2 rounded w-1/3"
                    value={searchValue}
                    onChange={(ev) => setSearchValue(ev.target.value)}
                    placeholder="Search tasks..."
                />

                <select
                    className="border p-2 rounded"
                    value={filterValue}
                    onChange={(e) => setFilterValue(e.target.value)}
                >
                    <option>All</option>
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                </select>

                <button
                    className="bg-green-500 text-white px-3 py-1 rounded"
                    onClick={() => {
                        setSelectedTask(undefined)
                        setFormOpen(true)
                    }}
                >
                    + Add Task
                </button>
            </div>

            <TaskList
                tasks={visibleTasks}
                onEdit={(x) => {
                    setSelectedTask(x)
                    setFormOpen(true)
                }}
                onDelete={deleteTask}
            />

            {formOpen ? (
                <TaskForm
                    task={selectedTask}
                    onSave={saveTask}
                    onClose={() => setFormOpen(false)}
                />
            ) : null}
        </div>
    )
}

export default Tasks
