import React from "react";

const UserCard = ({ user, onDelete, onEdit, setToggle }) => {
  let img = user?.image || "https://images.unsplash.com/photo-1746990381809-65f75d2a32e7?q=80&w=752&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  
  return (
    <div className="w-full max-w-sm border border-[#333333] rounded-xl gap-3 p-5 flex flex-col items-center bg-[#1a1a1a] shadow-xl hover:shadow-2xl transition-all duration-300 hover:border-[#444444]">
      <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-[#444444]">
        <img 
          className="w-full h-full object-cover" 
          src={img} 
          alt={user?.name || "User profile"} 
        />
      </div>
      
      <div className="w-full text-center space-y-1">
        <h3 className="text-xl font-semibold text-[#f0f0f0]">{user?.name}</h3>
        <p className="text-sm text-[#888888]">
          <span className={`inline-block px-2 py-1 rounded-full text-xs ${
            user?.role === "manager" 
              ? "bg-purple-900/30 text-purple-300 border border-purple-700" 
              : "bg-blue-900/30 text-blue-300 border border-blue-700"
          }`}>
            {user?.role === "manager" ? "👔 Manager" : "👤 Employee"}
          </span>
        </p>
        <p className="text-[#E4E4E4] font-medium">{user?.designation}</p>
        <p className="text-sm text-[#6b6c6e] break-all">{user?.email}</p>
        <p className="text-sm text-[#6b6c6e]">📞 {user?.mobile}</p>
      </div>
      
      <div className="flex w-full justify-between gap-3 mt-2">
        <button 
          onClick={() => onEdit(user)}
          className="px-4 py-2 w-1/2 border border-[#444444] rounded-lg text-[#E4E4E4] hover:bg-[#2a2a2a] transition-colors text-sm font-medium"
        >
          Update
        </button>
        <button 
          onClick={() => onDelete(user?.id)}
          className="px-4 py-2 w-1/2 border border-[#ff6b6b] rounded-lg text-[#ff6b6b] hover:bg-[#2a1a1a] transition-colors text-sm font-medium"
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default UserCard;