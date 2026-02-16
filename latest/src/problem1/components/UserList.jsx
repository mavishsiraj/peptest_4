import React from "react";
import User from "./User";

export default function UserList({ users }) {
  return (
    <div>
      {users.map((user, index) => (
        <User key={index} name={user} />
      ))}
    </div>
  );
}