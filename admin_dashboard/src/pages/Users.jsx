import { useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
import UserTable from "../components/UserTable";
import UserModal from "../components/UserModal";

function Users() {

  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Rahul",
      email: "rahul@gmail.com",
      mobile: "9876543210",
      role: "Admin"
    },
    {
      id: 2,
      name: "Sneha",
      email: "sneha@gmail.com",
      mobile: "9999999999",
      role: "User"
    }
  ]);

  const [showModal, setShowModal] = useState(false);

  const [editUser, setEditUser] = useState(null);

  const addUser = () => {

    setEditUser(null);

    setShowModal(true);

  };

  const saveUser = (data) => {

    if (editUser) {

      setUsers(
        users.map((item) =>
          item.id === editUser.id
            ? { ...data, id: editUser.id }
            : item
        )
      );

    } else {

      setUsers([
        ...users,
        {
          ...data,
          id: Date.now()
        }
      ]);

    }

    setShowModal(false);

  };

  const deleteUser = (id) => {

    setUsers(users.filter((item) => item.id !== id));

  };

  return (

    <AdminLayout>

      <div className="d-flex justify-content-between mb-3">

        <h3>User Management</h3>

        <button
          className="btn btn-primary"
          onClick={addUser}
        >
          + Add User
        </button>

      </div>

      <UserTable
        users={users}
        onEdit={(user) => {
          setEditUser(user);
          setShowModal(true);
        }}
        onDelete={deleteUser}
      />

      <UserModal
        show={showModal}
        editUser={editUser}
        onClose={() => setShowModal(false)}
        onSave={saveUser}
      />

    </AdminLayout>

  );

}

export default Users;