import React from "react";

const PostCard = ({ post, onDelete, onEdit }) => {
  let img = post?.image || "https://images.unsplash.com/photo-1746990381809-65f75d2a32e7?q=80&w=752&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  
  const hashtags = post?.hashtags?.split(' ') || [];
  
  return (
    <div className="w-full max-w-sm border border-[#333333] rounded-xl overflow-hidden bg-[#1a1a1a] shadow-xl hover:shadow-2xl transition-all duration-300 hover:border-[#444444] flex flex-col">
      <div className="w-full h-48 overflow-hidden">
        <img 
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" 
          src={img} 
          alt={post?.title || "Post image"} 
        />
      </div>
      
      <div className="p-5 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#2a2a2a] border border-[#444444] flex items-center justify-center">
              <i className="ri-user-3-line text-amber-400 text-sm"></i>
            </div>
            <span className="text-sm text-[#E4E4E4]">{post?.authorName}</span>
          </div>
          <span className="text-xs text-[#6b6c6e]">{post?.date}</span>
        </div>

        <h3 className="text-xl font-semibold text-[#f0f0f0] line-clamp-2">{post?.title}</h3>
        
        <div className="flex items-center gap-2">
          <span className="inline-block px-2 py-1 bg-[#2a2a2a] rounded-full text-xs text-amber-400 border border-[#444444]">
            {post?.category}
          </span>
        </div>

        <p className="text-sm text-[#888888] line-clamp-3">{post?.description}</p>
        
        <div className="flex flex-wrap gap-1 mt-1">
          {hashtags.map((tag, index) => (
            <span key={index} className="text-xs text-amber-400/80 hover:text-amber-400 cursor-pointer">
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4 mt-2 pt-2 border-t border-[#333333]">
          <div className="flex items-center gap-1 text-[#6b6c6e]">
            <i className="ri-heart-3-line hover:text-red-500 cursor-pointer"></i>
            <span className="text-xs">{post?.likes || 0}</span>
          </div>
          <div className="flex items-center gap-1 text-[#6b6c6e]">
            <i className="ri-chat-1-line hover:text-amber-400 cursor-pointer"></i>
            <span className="text-xs">{post?.comments?.length || 0}</span>
          </div>
        </div>
        
        <div className="flex w-full justify-between gap-3 mt-2">
          <button 
            onClick={() => onEdit(post)}
            className="flex-1 py-2 border border-[#444444] rounded-lg text-[#E4E4E4] hover:bg-[#2a2a2a] transition-colors text-sm font-medium flex items-center justify-center gap-1"
          >
            <i className="ri-edit-line text-amber-400"></i>
            Edit
          </button>
          <button 
            onClick={() => onDelete(post?.id)}
            className="flex-1 py-2 border border-[#ff6b6b] rounded-lg text-[#ff6b6b] hover:bg-[#2a1a1a] transition-colors text-sm font-medium flex items-center justify-center gap-1"
          >
            <i className="ri-delete-bin-line"></i>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostCard;