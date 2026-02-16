import { useState, useEffect } from "react";

export default function useUserSearch(users) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredUsers, setFilteredUsers] = useState(users);

  useEffect(() => {
    const result = users.filter(user =>
      user.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredUsers(result);
  }, [searchTerm, users]);

  return { searchTerm, setSearchTerm, filteredUsers };
}