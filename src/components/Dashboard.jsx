import { useState } from "react";
function Dashboard(){
    const[plan,setplan]=useState(false);
    const[completedtasks,setcompletedtasks]=useState([false,false,false]);
    return(
    <div className="dashboard">
<div className="sidebar">
<h2>NEXORA</h2>
<nav>
    <a href="/dashboard" className="active">Dashboard</a>
    <a href="projects">Projects</a>
    <a href="/tasks">Tasks</a>
    <a href="/analytics">Analytics</a>
    <a href="/assistant">Assistance</a>
    <a href="/notifications">Notifications</a>
</nav>
<div className="sidebarbottom">
    <a href="/settings">Settings</a>
    <a>Logout</a>
</div>
</div>
<div className="dashboardMain">
<div className="dashboardheader">
    <div>
    <h1>Good Morning, User</h1>
    <p>Hers's what's happening with your work today.</p>
    </div>
    <div className="headerActions">
        <a href="/notifications"><button>🔔</button></a>
        <a href="/settings"><div className="profile">US</div></a>
    </div>
</div> 
<div className="statsgrid">
    <div className="statcard">
        <span>total Tasks</span>
        <h2>12</h2>
    </div>
    <div className="statcard">
        <span>In Progress</span>
        <h2>5</h2>
    </div>
    <div className="statcard">
        <span>Completed</span>
        <h2>7</h2>
    </div>
    <div className="statcard">
        <span>Projects</span>
        <h2>4</h2>
    </div>
    </div>
    <div className="tasksSection">
        <div className="sectionheader">
            <h2>Today's Tasks</h2>
            <a href="/tasks">View All</a>
        </div>
        <div className="taskitem">
            <div className={completedtasks[0]? "completed" : ""}>
                <input type="checkbox" checked={completedtasks[0]} onChange={()=>
                setcompletedtasks(
                    completedtasks.map((task,index)=>
                    index=== 0 ? !task : task))} />
                <h3>Complete Homepage</h3>
                <p>Finish Nexora landing page design.</p>
            </div>
            <span className={completedtasks[0] ? "priority completedpriority" : "priority high"}>{completedtasks[0] ? "Done" : "HIGH"}</span>
        </div>
        <div className="taskitem">
            <div className={completedtasks[1] ? "completed" : ""}>
                <input type="checkbox" checked={completedtasks[1]} onChange={()=>
                    setcompletedtasks(
                        completedtasks.map((task,index)=>
                        index=== 1 ? !task :task
                    )
                    )} />
                <h3>fix login UI</h3>
                <p>improve space and form responsiveness</p>
            </div>
            <span className={completedtasks[1] ? "priority completedpriority": "priority high"}>{completedtasks[1] ? "Done" : "MEDIUM"}</span>
        </div>
        <div className="taskitem">
            <div className={completedtasks[2] ? "completed" : ""}>
                <input type="checkbox" checked={completedtasks[2]} onChange={()=>
                    setcompletedtasks(completedtasks.map((task,index)=>
                    index === 2 ? !task : task))
                } />
                <h3>Prepare Project Readme</h3>
                <p>Document the nexora project and features</p>
            </div>
            <span className={completedtasks[2] ? "priority completedpriority" : "priority high"}>{completedtasks[2] ? "Done" : "LOW"}</span>
        </div>
    </div>
    <div className="smartAlert">
        <strong>this task needs attention</strong>
        <p>"complete Homepage" is due tomorrow.consider finishing it today</p>
        </div>
        <div className="assistantcard">
            <h2>Nexora Assistant</h2>
            <p>you have 3 important tasks today.would you like help planning them??</p>
            <button onClick={()=>setplan(!plan)}>{plan ? "Hide Plan" : "Plan My Tasks"}</button>
            {plan && (
                <div className="taskplan">
                    <p>1.complete homepage</p>
                    <p>2.fix login UI</p>
                    <p>3.Prepare project Readme</p>
                    </div>
            )}
      </div>  
</div>
</div>


    );
}
export default Dashboard;