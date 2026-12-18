import { useState } from "react";

function Notifications(){
    const [readNotifications, setReadNotifications] = useState([]);

    return(
        <div className="notificationspage">
            <h1>Notifications</h1>
            <p>Stay updated with your tasks and projects.</p>

            <div
                className={`notificationcard ${
                    readNotifications.includes(0) ? "read" : ""
                }`}
                onClick={() => {
                    if(!readNotifications.includes(0)){
                        setReadNotifications([...readNotifications, 0]);
                    }
                }}
            >
                <div>
                    <h3>Task Due Soon</h3>
                    <p>Complete Homepage is due tomorrow.</p>
                </div>
                <span>Today</span>
            </div>

            <div
                className={`notificationcard ${
                    readNotifications.includes(1) ? "read" : ""
                }`}
                onClick={() => {
                    if(!readNotifications.includes(1)){
                        setReadNotifications([...readNotifications, 1]);
                    }
                }}
            >
                <div>
                    <h3>Project Updated</h3>
                    <p>Nexora Website progress reached 75%.</p>
                </div>
                <span>Yesterday</span>
            </div>

            <div
                className={`notificationcard ${
                    readNotifications.includes(2) ? "read" : ""
                }`}
                onClick={() => {
                    if(!readNotifications.includes(2)){
                        setReadNotifications([...readNotifications, 2]);
                    }
                }}
            >
                <div>
                    <h3>Task Completed</h3>
                    <p>You completed Fix Login UI.</p>
                </div>
                <span>2 days ago</span>
            </div>

        </div>
    );
}

export default Notifications;