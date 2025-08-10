import React from "react";

const UserList = ({ userData }) => {
  if (!userData || userData.length === 0) {
    return <p>No users yet.</p>;
  }

  return (
    <div id="UserList">
      <h2>Users:</h2>
      <ul>
        {userData.map((user) => (
          <li className="user-card" key={user.id || `${user.username}-${user.age}`}>
            {user.username} — {user.age} years old — {user.gender}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
