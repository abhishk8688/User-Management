import UserList from "../components/UserList";
import type { User } from "../App";

interface Props {
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
}

export default function Home({ users, setUsers }: Props) {
  return <UserList users={users} setUsers={setUsers} />;
}
