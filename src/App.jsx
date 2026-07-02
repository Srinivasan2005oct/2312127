import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [notifications, setNotifications] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const response = await axios.get(
        "http://4.224.186.213/evaluation-service/notifications",
        {
          params: {
            email: "2312127@nec.edu.in",
            name: "srinivasan",
            rollNo: "2312127",
            accessCode: "ER2Uyx",
            clientID: "742b0c89-5c41-4001-9664-10b831b698dd",
            clientSecret: "MSawzwGrpjyRuFKc",
          },
        }
      );
      processData(response.data);

    } catch (error) {
      console.log("❌ API failed → using dummy");

      const dummy = [
        { ID: "1", Type: "Placement", Message: "Amazon hiring", Timestamp: "2026-07-02 10:00:00" },
        { ID: "2", Type: "Result", Message: "Semester results", Timestamp: "2026-07-01 09:00:00" },
        { ID: "3", Type: "Event", Message: "Symposium", Timestamp: "2026-07-03 12:00:00" },
        { ID: "4", Type: "Placement", Message: "TCS hiring", Timestamp: "2026-07-02 08:00:00" },
        { ID: "5", Type: "Event", Message: "Workshop AI", Timestamp: "2026-07-01 14:00:00" },
        { ID: "6", Type: "Placement", Message: "Infosys hiring", Timestamp: "2026-07-03 09:00:00" },
        { ID: "7", Type: "Result", Message: "Internal marks", Timestamp: "2026-07-02 11:00:00" },
        { ID: "8", Type: "Event", Message: "Hackathon", Timestamp: "2026-07-04 15:00:00" },
        { ID: "9", Type: "Placement", Message: "Wipro hiring", Timestamp: "2026-07-01 17:00:00" },
        { ID: "10", Type: "Result", Message: "Revaluation results", Timestamp: "2026-07-03 08:30:00" },
        { ID: "11", Type: "Event", Message: "Cultural fest", Timestamp: "2026-07-03 18:00:00" },
        { ID: "12", Type: "Placement", Message: "Google hiring", Timestamp: "2026-07-05 10:00:00" },
      ];

      processData(dummy);
    }
  };

  const processData = (data) => {
    const priorityMap = {
      Placement: 3,
      Result: 2,
      Event: 1,
    };

    const sorted = data.sort((a, b) => {
      const p = priorityMap[b.Type] - priorityMap[a.Type];
      if (p !== 0) return p;
      return new Date(b.Timestamp) - new Date(a.Timestamp);
    });

    setNotifications(sorted);
  };
  const filteredData = notifications.filter(
    (item) =>
      item.Message.toLowerCase().includes(search.toLowerCase()) ||
      item.Type.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.container}>
      <h2>Notifications</h2>

      {/*  Search Box */}
      <input
        type="text"
        placeholder="Search (Placement / Result / Event)..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.search}
      />

      {filteredData.length === 0 ? (
        <p>No results...</p>
      ) : (
        filteredData.slice(0, 10).map((item) => (
          <div key={item.ID} style={styles.card}>
            <h3
              style={{
                color:
                  item.Type === "Placement"
                    ? "green"
                    : item.Type === "Result"
                    ? "blue"
                    : "orange",
              }}
            >
              {item.Type}
            </h3>

            <p>{item.Message}</p>
            <small>{item.Timestamp}</small>
          </div>
        ))
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "600px",
    margin: "auto",
    padding: "20px",
  },
  search: {
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  card: {
    border: "1px solid #ccc",
    padding: "12px",
    margin: "10px 0",
    borderRadius: "8px",
  },
};

export default App;