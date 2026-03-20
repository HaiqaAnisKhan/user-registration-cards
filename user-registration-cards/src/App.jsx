import { useState } from "react";
import { LoginForm } from "./components/LoginForm";
import { UserCards } from "./components/UserCards";

export default function App() {
    const [users, setUsers] = useState([]);
    function addUser(newUser) {
        setUsers([...users, newUser]);
    }
    return (
        <div>
            <LoginForm onAddUser={addUser} />
            <UserCards users={users} />
        </div>
    );
}