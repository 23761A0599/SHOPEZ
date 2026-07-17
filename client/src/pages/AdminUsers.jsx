import { useEffect, useState } from "react";
import { getAllUsers } from "../api/userApi";
import "../styles/AdminUsers.css";

function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] =
    useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const data =
        await getAllUsers();

      setUsers(data);
    } catch (error) {
      console.log(error);
      alert(
        "Failed to load users"
      );
    }
  };

  const filteredUsers =
    users.filter(
      (user) =>
        user.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||
        user.email
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )
    );

  const adminCount =
    users.filter(
      (user) => user.isAdmin
    ).length;

  return (
    <div className="admin-users-container">
      <h1 className="admin-users-title">
        User Management
      </h1>

      <div className="users-stats">
        <div className="user-stat-card">
          <h2>{users.length}</h2>
          <p>Total Users</p>
        </div>

        <div className="user-stat-card">
          <h2>{adminCount}</h2>
          <p>Admin Users</p>
        </div>
      </div>

      <input
        type="text"
        placeholder="Search by name or email..."
        className="search-box"
        value={search}
        onChange={(e) =>
          setSearch(
            e.target.value
          )
        }
      />

      <div className="users-table-container">
        <table className="users-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.length ===
            0 ? (
              <tr>
                <td colSpan="3">
                  No Users Found
                </td>
              </tr>
            ) : (
              filteredUsers.map(
                (user) => (
                  <tr
                    key={user._id}
                  >
                    <td>
                      {user.name}
                    </td>

                    <td>
                      {user.email}
                    </td>

                    <td>
                      {user.isAdmin ? (
                        <span className="admin-badge">
                          Admin
                        </span>
                      ) : (
                        <span className="user-badge">
                          User
                        </span>
                      )}
                    </td>
                  </tr>
                )
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminUsers;