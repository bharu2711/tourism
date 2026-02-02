import React from "react";
import { useParams } from "react-router-dom";

function Booking() {
  const { id } = useParams(); // Get booking package ID from the URL

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Booking Details</h1>
      <p>You are booking package ID: <strong>{id}</strong></p>

      <form style={{ maxWidth: "500px", marginTop: "2rem" }}>
        <div style={{ marginBottom: "1rem" }}>
          <label>Full Name:</label>
          <input type="text" name="name" placeholder="Enter your name" required style={{ width: "100%", padding: "0.5rem" }} />
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label>Email:</label>
          <input type="email" name="email" placeholder="Enter your email" required style={{ width: "100%", padding: "0.5rem" }} />
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label>Travel Date:</label>
          <input type="date" name="date" required style={{ width: "100%", padding: "0.5rem" }} />
        </div>

        <button type="submit" style={{ padding: "0.5rem 1.5rem" }}>
          Confirm Booking
        </button>
      </form>
    </div>
  );
}

export default Booking;
