import { useEffect, useState } from "react";
import { getUsers } from "./api/endpoints/user";

export default function UserList() {
  const [listOfUser, setListOfUser] = useState([]); // fetched users
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch users once when the component mounts
  useEffect(() => {
    const fetchUsers = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await getUsers();
        if (response.status === 200) {
          setListOfUser(response.data);
        } else {
          // Treat any non-200 response as a failure
          throw new Error("user not found");
        }
      } catch (error) {
        setError(`Error fetching users: ${error.message}`);
      } finally {
        setIsLoading(false);
      }
    };
    fetchUsers();
  }, []); // empty array = runs only once

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="container mx-auto px-4 py-8">
        <h1 className="flex justify-center text-3xl font-bold mb-8 text-indigo-700">
          Users List
        </h1>

        {/* Loading and error feedback */}
        {isLoading && (
          <p className="text-center text-gray-500 text-lg">...Loading</p>
        )}
        {error && (
          <p className="text-center text-red-600 bg-red-100 border border-red-300 rounded-md py-2 px-4 mb-6 max-w-md mx-auto">
            {error}
          </p>
        )}

        {/* Responsive grid: 1 col mobile, 2 small, 3 large */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {listOfUser.map((user) => (
            <li
              key={user.id}
              className="user-card bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200 p-5 border border-gray-100"
            >
              <h2 className="text-xl font-semibold text-indigo-600 mb-1">
                {user.name}
              </h2>
              <p className="text-gray-600 text-sm mb-1">{user.email}</p>
              <p className="text-blue-600 text-sm mb-1 hover:underline">
                {user.website}
              </p>
              {/* Nested field from the user's address object */}
              <p className="text-gray-500 text-sm">{user.address.city}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
