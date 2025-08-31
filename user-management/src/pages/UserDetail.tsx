import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchUsers } from "../services/api";

export default function UserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    fetchUsers().then(res => {
      setUser(res.data.find((u: any) => u.id === Number(id)));
    });
  }, [id]);

  if (!user) return <p className="text-center mt-6">Loading...</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold">{user.name}</h2>
      <p className="mt-2">Email: {user.email}</p>
      <p>Phone: {user.phone}</p>
    </div>
  );
}
