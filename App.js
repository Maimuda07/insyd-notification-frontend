// App.js
import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [notifications, setNotifications] = useState([]);
  const [eventType, setEventType] = useState("like");
  const userId = "u2"; // Mock logged-in user
  const sourceUserId = "u1";

  // Polling notifications every 5 sec
  useEffect(() => {
    const fetchNotifications = async () => {
      const res = await axios.get(`http://localhost:4000/notifications/${userId}`);
      setNotifications(res.data);
    };
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 5000);
    return () => clearInterval(interval);
  }, []);

  // Trigger event
  const triggerEvent = async () => {
    await axios.post("http://localhost:4000/events", {
      type: eventType,
      sourceUserId,
      targetUserId: userId,
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Insyd Notifications</h2>
      
      <div>
        <select value={eventType} onChange={(e) => setEventType(e.target.value)}>
          <option value="like">Like</option>
          <option value="follow">Follow</option>
        </select>
        <button onClick={triggerEvent}>Trigger Event</button>
      </div>

      <h3>Your Notifications</h3>
      <ul>
        {notifications.map((n) => (
          <li key={n.notificationId}>
            {n.content} – {new Date(n.timestamp).toLocaleString()}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
