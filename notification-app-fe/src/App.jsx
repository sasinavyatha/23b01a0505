import { useEffect, useState } from "react";
import { getNotifications } from "./api/notificationApi";

function App() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    async function loadData() {
      const data = await getNotifications();
      setNotifications(data);
    }

    loadData();
  }, []);

  return (
    <div>
      <h1>Campus Notification App</h1>

      {notifications.map((item) => (
        <div key={item.ID}>
          <h3>{item.Type}</h3>
          <p>{item.Message}</p>
          <small>{item.Timestamp}</small>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default App;
