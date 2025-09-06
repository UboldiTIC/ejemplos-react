import { useState, useEffect, use } from 'react';
import React from 'react';

const UserList = () => {
    const [users, setUsers] = React.useState([]);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((response) => response.json())
            .then((data) => setUsers(data))
            .catch((error) => console.error("Error fetching data:", error));
    }, []);

    return (
        <div>
            <h1>Lista de Usuarios</h1>
            <ul>
                {
                    users.map((user) => (
                        <li key={user.id}>
                            <strong>{user.name}</strong> - {user.email}
                            <p>Ciudad: {user.address.city}</p>
                        </li>
                    ))
                }
            </ul>
        </div>
    );
}

export default UserList;