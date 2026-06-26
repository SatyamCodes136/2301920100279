import { useEffect, useState } from "react";
import api from "./services/api";

function App() {
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [response, setResponse] = useState("");

  // Fetch data from backend
  useEffect(() => {
    console.log("✅ useEffect started");

    api
      .get("/hello")
      .then((res) => {
        console.log("✅ GET Response:", res.data);
        setMessage(res.data.message);
      })
      .catch((err) => {
        console.error("❌ GET Error:", err);
      });
  }, []);

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("✅ Submit button clicked");
    console.log("Sending:", { name });

    try {
      const res = await api.post("/data", {
        name,
      });

      console.log("✅ POST Response:", res.data);

      setResponse(res.data.message);
      setName("");
    } catch (err) {
      console.error("❌ POST Error:", err);
    }
  };

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "50px auto",
        textAlign: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1>🚀 Full Stack Test</h1>

      <h2>Backend says:</h2>
      <p>{message || "Loading..."}</p>

      <hr />

      <h2>Send Data to Backend</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            padding: "10px",
            width: "250px",
            marginRight: "10px",
          }}
        />

        <button
          type="submit"
          style={{
            padding: "10px 20px",
            cursor: "pointer",
          }}
        >
          Submit
        </button>
      </form>

      {response && (
        <div
          style={{
            marginTop: "20px",
            color: "green",
            fontWeight: "bold",
          }}
        >
          {response}
        </div>
      )}
    </div>
  );
}

export default App;
