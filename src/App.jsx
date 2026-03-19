import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import PostCard from './components/PostCard'
import AddPostForm from './components/AddPostForm'

const App = () => {
  const [toggle, setToggle] = useState(true);
  const [posts, setPosts] = useState([]);
  const [editingPost, setEditingPost] = useState(null);

  useEffect(() => {
    const storedPosts = JSON.parse(localStorage.getItem("posts")) || [];
    setPosts(storedPosts);
  }, []);

  const refreshPosts = () => {
    const storedPosts = JSON.parse(localStorage.getItem("posts")) || [];
    setPosts(storedPosts);
  };

  const deletePost = (postId) => {
    const updatedPosts = posts.filter(post => post.id !== postId);
    localStorage.setItem("posts", JSON.stringify(updatedPosts));
    setPosts(updatedPosts);
  };

  const handleEdit = (post) => {
    setEditingPost(post);
    setToggle(false);
  };

  const handleUpdate = (updatedPost) => {
    const updatedPosts = posts.map(post => 
      post.id === updatedPost.id ? updatedPost : post
    );
    localStorage.setItem("posts", JSON.stringify(updatedPosts));
    setPosts(updatedPosts);
    setEditingPost(null);
    setToggle(true);
  };

  return (
    <div className='h-full w-full gap-2 p-2 flex flex-col  min-h-screen'>
      <Navbar toggle={toggle} setToggle={setToggle}/>
      <div className='flex-1'>
        {toggle ? (
          <>
            {posts.length === 0 ? (
              <div className="h-[calc(100vh-120px)] flex flex-col items-center justify-center text-center p-8">
                <div className="w-32 h-32 bg-[#1a1a1a] rounded-full border border-[#333333] flex items-center justify-center mb-6">
                  <i className="ri-article-line text-6xl text-[#444444]"></i>
                </div>
                <h2 className="text-2xl font-semibold text-[#f0f0f0] mb-3">No Posts Yet</h2>
                <p className="text-[#888888] max-w-md mb-8">
                  Start sharing your thoughts with the world. Create your first post now!
                </p>
                <button
                  onClick={() => setToggle(false)}
                  className="bg-[#2a2a2a] text-[#E4E4E4] px-6 py-3 rounded-xl font-medium hover:bg-[#3a3a3a] transition-colors border border-[#444444] flex items-center gap-2"
                >
                  <i className="ri-add-line text-amber-400"></i>
                  Create Your First Post
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 p-4">
                {posts.map((post) => (
                  <PostCard 
                    key={post.id} 
                    post={post}
                    onDelete={deletePost}
                    onEdit={handleEdit}
                  />
                ))}
              </div>
            )}
          </>
        ) : (
          <AddPostForm 
            setToggle={setToggle}
            refreshPosts={refreshPosts}
            editingPost={editingPost}
            setEditingPost={setEditingPost}
            onUpdate={handleUpdate}
          />
        )}
      </div>
    </div>
  )
}

export default App