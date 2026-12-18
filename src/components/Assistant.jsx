import {useState} from "react";
function Assistant(){
    const[message,setMessage]=useState("");
    const [response,setResponse]=useState("");
    function handleSend(){
    if(!message.trim()){
        return;
    }

    const text = message.toLowerCase();

    if(text.includes("task")){
        setResponse("You have 3 important tasks. Start with Complete Homepage because it is high priority.");
    }
    else if(text.includes("project")){
        setResponse("Your Nexora Website is currently 75% complete. Keep focusing on the remaining high-priority tasks.");
    }
    else if(text.includes("help")){
        setResponse("Sure! I can help you plan tasks, check project progress, and improve your productivity.");
    }
    else{
        setResponse("I can help you with tasks, projects, and productivity. Try asking about your tasks or projects.");
    }

    setMessage("");
}
    return(
        <div className="assistantpage">
            <h1>Nexora Assistant</h1>
            <p> your productivity</p>
            <div className="assistantbox">
                <div className="assistantmessage">
                    <strong>Nexora Assistant</strong>
                    <p>Hii! I can help you plan your tasks and stay productive.</p>
                </div>
                {
                    response && (
                        <div className="assistantresponse">
                            <strong>Nexora Assistant</strong>
                            <p>{response}</p>
                            </div>
                    )
                }
                <div className="assistantinput">
                    <input type="text" placeholder="Ask Nexora Assistant..." value={message} onChange={(e)=> setMessage(e.target.value)}/>
                    <button onClick={handleSend}>send</button>
                </div>
            </div>
        </div>
    );
}
export default Assistant;