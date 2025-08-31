import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import UserForm from "./components/UserForm";
import NotFound from "./pages/NotFound";
import { useEffect, useState } from "react";
import { fetchUsers } from "./services/api";

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
}

function App() {
  const [users, setUsers] = useState<User[]>([]);

  // fetch users only once
  useEffect(() => {
    fetchUsers().then(res => setUsers(res.data));
  }, []);

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home users={users} setUsers={setUsers} />} />
        <Route path="/create" element={<UserForm users={users} setUsers={setUsers} />} />
        <Route path="/edit/:id" element={<UserForm users={users} setUsers={setUsers} />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
