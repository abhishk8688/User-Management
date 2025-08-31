import { useState, useEffect } from "react";
import { createUser, updateUser } from "../services/api";
import { useNavigate, useParams } from "react-router-dom";
import type { User } from "../App";

interface Props {
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
}

export default function UserForm({ users, setUsers }: Props) {
  const [user, setUser] = useState({ name: "", email: "", phone: "" });
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      const existingUser = users.find(u => u.id === Number(id));
      if (existingUser) setUser(existingUser);
    }
  }, [id, users]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (id) {
  
      updateUser(Number(id), user).then(() => {
        setUsers(users.map(u => (u.id === Number(id) ? { ...u, ...user } : u)));
        navigate("/");
      });
    } else {
    
      createUser(user).then(res => {
        setUsers([...users, res.data]); 
        navigate("/");
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto mt-6 space-y-4">
      <input
        type="text"
        value={user.name}
        onChange={e => setUser({ ...user, name: e.target.value })}
        placeholder="Name"
        className="w-full p-2 border rounded"
        required
      />
      <input
        type="email"
        value={user.email}
        onChange={e => setUser({ ...user, email: e.target.value })}
        placeholder="Email"
        className="w-full p-2 border rounded"
        required
      />
      <input
        type="text"
        value={user.phone}
        onChange={e => setUser({ ...user, phone: e.target.value })}
        placeholder="Phone"
        className="w-full p-2 border rounded"
        required
      />
      <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded">
        {id ? "Update User" : "Create User"}
      </button>
    </form>
  );
}
