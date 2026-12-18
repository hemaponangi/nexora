import { useState } from "react";

function Projects(){
    const [showform,setshowform]=useState(false);
    const[newprojectname,setnewprojectname]=useState("");
    const[newprojectdescription,setnewprojectdescription]=useState("");
    const [projects,setprojects]=useState([
        {
            name:"Nexora Website",
            description: "Build the Nexora frontend experience",
            progress: 75,
            tasks :8
        },
        {
            name: "AI Dashboard",
            description: "Design an intelligent project dashboard",
            progress:45,
            tasks:12
        },
        {
            name:"Portfolio",
            description: "Create a professional developer portfolio",
            progress:60,
            tasks :6
        },
        {
            name:"Mobile App",
            description: "Plan the Nexora mobile experience",
            progress: 25,
            tasks: 10
        }
    ]);
    function handlecreateproject(){
        if(!newprojectname.trim() || !newprojectdescription.trim()){
            alert("please enter project name and description");
            return;
        }
        const newproject={
            name: newprojectname,
            description: newprojectdescription,
            progress: 0,
            tasks:0
        };
        setprojects([...projects,newproject]);
        setnewprojectname("");
        setnewprojectdescription("");
        setshowform(false);
    }
    return(
        <div className="projectspage">
            <div className="projectsheader">
    <div>
        <h1>My Projects</h1>
        <p>Track your projects and monitor your progress.</p>
    </div>

    <button onClick={()=>setshowform(!showform)}>{showform ? "close" : "+New Project"}</button>
</div>
{showform && (
    <div className="addprojectform">
        <input type="text" placeholder="project name" value={newprojectname} onChange={(e)=>setnewprojectname(e.target.value)}/>
        <input type="text" placeholder="project description" value={newprojectdescription} onChange={(e)=> setnewprojectdescription(e.target.value)}/>
        <button onClick={handlecreateproject}>create project</button>
        </div>
)}
<div className="projectsgrid">
    {projects.map((project) => (
        <div className="projectcard">
            <h2>{project.name}</h2>
            <p>{project.description}</p>

            <div className="projectprogress">
                <div className="progressheader">
                    <span>Progress</span>
                    <span>{project.progress}%</span>
                </div>

                <div className="progressbar">
                    <div
                        className="progressfill"
                        style={{ width: `${project.progress}%` }}
                    ></div>
                </div>
            </div>

            <span className="projecttasks">
                {project.tasks} Tasks
            </span>
        </div>
    ))}
</div>
        </div>
    );
}
export default Projects;