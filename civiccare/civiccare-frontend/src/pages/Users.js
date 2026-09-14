import { useEffect, useState } from "react";
import api from "../services/api";
import AdminHeader from "../components/AdminHeader";

function Users() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        loadUsers();
    }, []);

    const loadUsers = async () => {
        try {
            const response = await api.get("/users");
            setUsers(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <>
            <AdminHeader />

            <div
                style={{
                    padding: "105px 40px 40px",
                    background: "#f4f8fc",
                    minHeight: "100vh",
                    boxSizing: "border-box"
                }}
            >
                <h2
                    style={{
                        marginBottom: "25px",
                        color: "#0f172a",
                        fontSize: "28px"
                    }}
                >
                    Registered Users
                </h2>

                <table
                    border="1"
                    cellPadding="10"
                    style={{
                        width: "100%",
                        background: "white",
                        borderCollapse: "collapse"
                    }}
                >
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                        </tr>
                    </thead>

                    <tbody>
                        {users.map(user => (
                            <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>{user.role}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    );
}

export default Users;