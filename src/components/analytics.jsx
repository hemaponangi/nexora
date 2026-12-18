const totaltasks=42;
const completedtasks=28;
const completionrate=Math.round((completedtasks/totaltasks)*100);
function Analytics(){
    const projects=[
        {
            name:"Nexora website",
            progress: 75
        },
        {
            name: "AI Dashboard",
            progress : 45
        },
        {
            name: "portfolio",
            progress:60
        }
    ]
    return(
        <div className="analyticspage">
            <h1>Analytics</h1>
            <p>Track your productitvity and project performance</p>
            <div className="anlyticsgrid">
                <div className="analyticscard">
                    <span>Total tasks</span>
                    <h2>42</h2>
                </div>
                <div className="analyticscard">
                    <span>completed</span>
                    <h2>28</h2>
                </div>
                <div className="analyticscard">
                    <span>In progress</span>
                    <h2>9</h2>
                </div>
                <div className="analyticscard">
                    <span>overdue</span>
                    <h2>5</h2>
                </div>
            </div>
            <div className="completionsection">
                <div className="completionheader">
                    <h2>completion rate</h2>
                    <span>{completionrate}</span>
                </div>
                <div className="completionbar">
                    <div className="completionfill" style={{width: `${completionrate}%`}}>
                        
                    </div>
                </div>
                <p> 28 of 42 tasks completed</p>
            </div>
            <div className="projectanalytics">
                <h2>Project progress</h2>
                {projects.map((project)=>(
                    <div className="projectprogressitem">
                        <div className="projectprogressheader">
                            <span>{project.name}</span>
                            <span>{project.progess}</span>
                            </div>
                            <div className="projectprogreebar">
                                <div className="projectprogressfill" style={{width:`${project.progress}%`}}>
                                    </div>
                                </div>
                        </div>
                ))}
                    
            
              <div className="productivityinsight">
                <h2>Productivity Insight</h2>
                <p>You're making good progress. keep focusing on your high priority tasks to 
                    improve your completion rate.
                </p>
                </div> 
                
            </div>
        </div>
    );
}
export default Analytics;