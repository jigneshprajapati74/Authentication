import { useState, useEffect } from "react";

export default function Profile() {
  const [user, setUser] = useState({});

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) setUser(storedUser);
  }, []);

  const updateProfile = () => {
    localStorage.setItem("user", JSON.stringify(user));
    alert("Profile Updated!");
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-md w-96">
        <h1 className="text-2xl font-bold mb-6 text-center">My Profile</h1>

        <input
          className="w-full p-3 border rounded mb-3"
          value={user.name || ""}
          onChange={(e) => setUser({ ...user, name: e.target.value })}
        />

        <input
          className="w-full p-3 border rounded mb-3"
          value={user.email || ""}
          onChange={(e) => setUser({ ...user, email: e.target.value })}
        />

        <button
          onClick={updateProfile}
          className="w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700"
        >
          Save Changes
        </button>

        <button
          onClick={() => (window.location.href = "/")}
          className="w-full bg-gray-600 text-white py-2 rounded mt-3 hover:bg-gray-700"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
