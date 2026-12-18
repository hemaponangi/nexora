import { useState } from "react";

function Tasks(){
    const [search,setsearch]=useState("");
    const [priorityFilter,setpriorityFilter]=useState("ALL");
    const[completedtasks,setcompletedtasks]=useState([]);
    const [showForm,setShowForm]=useState(false);
    const [newtitle,setnewtitle]=useState("");
    const[newdescription,setnewdescription]=useState("");
    const [newpriority,setnewpriority]=useState("HIGH");
    const [tasks,settasks]=useState([
        {
            title: "complete Homepage",
            description: "FinishNexora landing page design",
            priority: "HIGH"
        },
        {
            title:"Fix Login UI",
            description: "Improve spacing and form responsiveness",
            priority: "MEDIUM"
        },
        {
            title: "Prepare Project ReadME",
            description: "Document the Nexora project and features",
            priority: "LOW"
        }
    ]);
    function handleAddtask(){
        if(!newtitle.trim() || !newdescription.trim()){
            alert("please enter task title and description");
            return;
        }
        const newtask={
            title: newtitle,
            description:newdescription,
            priority:newpriority
        };
        settasks([...tasks,newtask]);
        setnewtitle("");
        setnewdescription("");
        setnewpriority("HIGH")
        setShowForm(false);
    }
    const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase()) &&
    (priorityFilter === "ALL" || task.priority === priorityFilter)
);
    return(
        <div className="taskpage">
        <div className="taskpageheader">
            <div>
            <h1>My Tasks</h1>
            <p>Manage your tasks, priorities, and deadlines.</p>
            </div>
            <div>
            <input
                type="text"
               placeholder="Search tasks..."
                value={search}
                onChange={(e) => setsearch(e.target.value)}
                />
                <select value={priorityFilter}
                onChange={(e)=> setpriorityFilter(e.target.value)}>
                    <option value="ALL">All Priorirties</option>
                    <option value="HIGH">High</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="LOW">Low</option>
                </select>
            <button onClick={()=>setShowForm(!showForm)}>{showForm ? "close" : "Addtask"}</button>
            </div>
        </div>
        {showForm && (
            <div className="addtaskform">
                <input type="text" placeholder="task title" value={newtitle} onChange={(e)=>setnewtitle(e.target.value)}/>
                <input type="text" placeholder="task description" value={newdescription} onChange={(e)=>setnewdescription(e.target.value)}/>
                <select value={newpriority} onChange={(e)=>setnewpriority(e.target.value)}>
                    <option value="HIGH">High</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="LOW">Low</option>
                </select>
                <button onClick={handleAddtask}>Add Task</button>
                </div>
        )}
        {filteredTasks.length===0 && (
            <div className="emptystate">
                <h3>No tasks found</h3>
                <p>Try a different search or priority filter</p>
                </div>
            )}
        {filteredTasks.map((task)=>(
            <div className={`taskcard ${completedtasks.includes(tasks.indexOf(task))?"completed":""}`}>
                <input type="checkbox" checked={completedtasks.includes(tasks.indexOf(task))}
                onChange={()=>{
                    const index=tasks.indexOf(task);
                    if(completedtasks.includes(index)){
                        setcompletedtasks(
                            completedtasks.filter((item)=>item!==index)
                        );
                    }
                    else{
                        setcompletedtasks([...completedtasks,index]);
                    }
                }}/>
                <div>
                    <h3>{task.title}</h3>
                    <p>{task.description}</p>
                </div>

                <span className={`priority ${task.priority.toLowerCase()}`}>
                    {task.priority}
                </span>
            </div>
        ))}

    </div>
    );
}
export default Tasks;