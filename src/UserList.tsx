import React from "react";


interface User {
  id: number;
  name: string;
  isActive: boolean;
  role?: string;
}

const UserList: React.FC = () => {
  
  const users: User[] = [
    { id: 1, name: "Mayra rodriguez", isActive: true, role: "admin" },
    { id: 2, name: "Wilmara castillo", isActive: false },
    { id: 3, name: "Tania ferrufino", isActive: true, role: "user" },
    { id: 4, name: "Oscar vivas", isActive: false, role: "guest" },
  ];

  return (
    <div>
      {users.map((user) => (
        <div
          key={user.id}
          className="border p-4 mb-2 rounded shadow-sm bg-white"
        >
          <h2 className="font-bold text-lg mb-1">{user.name}</h2>
          <p className="mb-1">
            Estado: {user.isActive ? (
              <span className="text-green-600 font-semibold">Activo</span>
            ) : (
              <span className="text-red-600 font-semibold">Inactivo</span>
            )}
          </p>
          {user.role && (
            <p className="text-sm text-gray-500">Rol: {user.role}</p>
          )}
        </div>
      ))}
    </div>
  );
};

export default UserList;
