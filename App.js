import { useState } from "react";

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState("");
  const [showId, setShowId] = useState("");
  const [seatId, setSeatId] = useState("");
  const [message, setMessage] = useState("");

  const login = async () => {
    const res = await fetch("http://localhost:8083/v1/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.text();
    setToken(data);
  };

  const lockSeat = async () => {
    const res = await fetch("http://localhost:8082/v1/bookings/lock", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        showId,
        seatId,
        userId: "USER:1",
      }),
    });
    const data = await res.json();
    setMessage(JSON.stringify(data));
  };

  const confirmBooking = async () => {
    const res = await fetch("http://localhost:8082/v1/bookings/confirm", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        showId,
        seatId,
        userId: "USER:1",
      }),
    });
    const data = await res.json();
    setMessage(JSON.stringify(data));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Booking UI</h2>

      <h3>Login</h3>
      <input placeholder="username" onChange={(e) => setUsername(e.target.value)} />
      <input placeholder="password" type="password" onChange={(e) => setPassword(e.target.value)} />
      <button onClick={login}>Login</button>

      <h3>Booking</h3>
      <input placeholder="showId" onChange={(e) => setShowId(e.target.value)} />
      <input placeholder="seatId" onChange={(e) => setSeatId(e.target.value)} />

      <br /><br />
      <button onClick={lockSeat}>Lock Seat</button>
      <button onClick={confirmBooking}>Confirm Booking</button>

      <h3>Response</h3>
      <p>{message}</p>
    </div>
  );
}

export default App;