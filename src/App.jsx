import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import UserCard from './components/UserCard'
import AddUserForm from './components/AddUserForm'

const App = () => {
  const [toggle, setToggle] = useState(true);
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);

  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(storedUsers);
  }, []);

  const refreshUsers = () => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(storedUsers);
  };

  const deleteUser = (userId) => {
    const updatedUsers = users.filter(user => user.id !== userId);
    localStorage.setItem("users", JSON.stringify(updatedUsers));
    setUsers(updatedUsers);
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setToggle(false);
  };

  const handleUpdate = (updatedUser) => {
    const updatedUsers = users.map(user => 
      user.id === updatedUser.id ? updatedUser : user
    );
    localStorage.setItem("users", JSON.stringify(updatedUsers));
    setUsers(updatedUsers);
    setEditingUser(null);
    setToggle(true);
  };

  return (
    <div className='h-full w-full gap-2 p-2 flex flex-col bg-[#0e0e0e] min-h-screen'>
      <Navbar toggle={toggle} setToggle={setToggle}/>
      <div className='flex-1'>
        {toggle ? (
          <>
            {users.length === 0 ? (
              // Empty State - No Users
              <div className="h-[calc(100vh-120px)] flex flex-col items-center justify-center text-center p-8">
                <div className="w-32 h-32 bg-[#1a1a1a] rounded-full border border-[#333333] flex items-center justify-center mb-6">
                  <i className="ri-user-search-line text-6xl text-[#444444]"></i>
                </div>
                <h2 className="text-2xl font-semibold text-[#f0f0f0] mb-3">No Users Found</h2>
                <p className="text-[#888888] max-w-md mb-8">
                  You haven't added any employees yet. Start building your team by adding your first employee.
                </p>
                <button
                  onClick={() => setToggle(false)}
                  className="bg-[#2a2a2a] text-[#E4E4E4] px-6 py-3 rounded-xl font-medium hover:bg-[#3a3a3a] transition-colors border border-[#444444] flex items-center gap-2"
                >
                  <i className="ri-add-line text-amber-400"></i>
                  Add Your First Employee
                </button>
              </div>
            ) : (
              // Grid of Users
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 p-4">
                {users.map((user) => (
                  <UserCard 
                    key={user.id} 
                    user={user}
                    onDelete={deleteUser}
                    onEdit={handleEdit}
                    setToggle={setToggle}
                  />
                ))}
              </div>
            )}
          </>
        ) : (
          <AddUserForm 
            setToggle={setToggle}
            refreshUsers={refreshUsers}
            editingUser={editingUser}
            setEditingUser={setEditingUser}
            onUpdate={handleUpdate}
          />
        )}
      </div>
    </div>
  )
}

export default App