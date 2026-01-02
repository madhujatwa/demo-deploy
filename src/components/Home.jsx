import React, { useEffect, useState } from "react";

const API_URL = "http://localhost:8080/api/users"; 
// 👉 agar deploy hai to yaha apna backend URL daalna

const Home = () => {
  const [users, setUsers] = useState([]);
  const [username, setUsername] = useState("");
  const [editId, setEditId] = useState(null);

  // GET ALL USERS
  const fetchUsers = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setUsers(data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // CREATE / UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      // UPDATE
      await fetch(`${API_URL}/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username }),
      });
      setEditId(null);
    } else {
      // CREATE
      await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username }),
      });
    }

    setUsername("");
    fetchUsers();
  };

  // DELETE
  const deleteUser = async (id) => {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
    fetchUsers();
  };

  // EDIT
  const editUser = (user) => {
    setUsername(user.username);
    setEditId(user.id);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>User CRUD (React + Spring Boot)</h2>

      {/* FORM */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <button type="submit">
          {editId ? "Update User" : "Add User"}
        </button>
      </form>

      <hr />

      {/* USER LIST */}
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.username}{" "}
            <button onClick={() => editUser(user)}>Edit</button>
            <button onClick={() => deleteUser(user.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Home;
