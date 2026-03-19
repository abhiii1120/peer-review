import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

const AddPostForm = ({setToggle, refreshPosts, editingPost, setEditingPost, onUpdate}) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (editingPost) {
      setValue("authorName", editingPost.authorName);
      setValue("title", editingPost.title);
      setValue("image", editingPost.image);
      setValue("description", editingPost.description);
      setValue("hashtags", editingPost.hashtags);
      setValue("category", editingPost.category);
      if (editingPost.image) {
        setPreviewUrl(editingPost.image);
      }
    } else {
      reset();
      setSelectedImage(null);
      setPreviewUrl("");
    }
  }, [editingPost, setValue, reset]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result);
        setValue("image", reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFormSubmit = (data) => {
    if (editingPost) {
      const updatedPost = {
        ...data,
        id: editingPost.id,
        date: new Date().toLocaleDateString(),
      };
      onUpdate(updatedPost);
    } else {
      const existingPosts = JSON.parse(localStorage.getItem("posts")) || [];
      const nextId = existingPosts.length > 0 
        ? Math.max(...existingPosts.map(post => post.id)) + 1 
        : 1;
      const newPost = {
        ...data,
        id: nextId,
        date: new Date().toLocaleDateString(),
        likes: 0,
        comments: [],
      };
      const updatedPosts = [...existingPosts, newPost];
      localStorage.setItem("posts", JSON.stringify(updatedPosts));
      reset();
      setSelectedImage(null);
      setPreviewUrl("");
      setToggle(prev => !prev);
      refreshPosts();
    }
  };

  const handleCancel = () => {
    setEditingPost(null);
    reset();
    setSelectedImage(null);
    setPreviewUrl("");
    setToggle(prev => !prev);
  };

  return (
    <div className="h-full w-full flex justify-center items-center">
      <div className="w-full max-w-2xl flex flex-col gap-6 p-8 sm:p-10">
        <div className="font-medium text-2xl flex flex-col text-[#f0f0f0]">
          {editingPost ? "Edit Post" : "Create New Post"}
          <span className="font-normal text-sm text-[#6b6c6e]">
            {editingPost 
              ? "Update your post information below." 
              : "Share your thoughts with the world."}
          </span>
        </div>

        <form
          onSubmit={handleSubmit(handleFormSubmit)}
          className="flex flex-col gap-5"
        >
          {/* Author Name */}
          <div className="flex flex-col gap-1">
            <label className="font-normal text-sm flex items-center gap-4 text-[#E4E4E4]">
              Author Name:
              {errors.authorName && (
                <span className="text-[#ff9494] bg-[#160505] p-[4px] font-light text-sm">
                  {errors.authorName.message}
                </span>
              )}
            </label>
            <input
              className="border-b border-[#d1d5db] p-2 text-[#E4E4E4] text-md focus:outline-none focus:border-[#6b6c6e] bg-transparent"
              type="text"
              {...register("authorName", { required: "Author name is required" })}
              placeholder="Eg. John Doe"
            />
          </div>

          {/* Post Title */}
          <div className="flex flex-col gap-1">
            <label className="font-normal text-sm flex items-center gap-4 text-[#E4E4E4]">
              Post Title:
              {errors.title && (
                <span className="text-[#ff9494] bg-[#160505] p-[4px] font-light text-sm">
                  {errors.title.message}
                </span>
              )}
            </label>
            <input
              className="border-b border-[#d1d5db] p-2 text-[#E4E4E4] text-md focus:outline-none focus:border-[#6b6c6e] bg-transparent"
              type="text"
              {...register("title", { required: "Post title is required" })}
              placeholder="Eg. My Amazing Journey"
            />
          </div>

          {/* Image Upload */}
          <div className="flex flex-col gap-2">
            <label className="font-normal text-sm text-[#E4E4E4]">
              Image:
              {errors.image && (
                <span className="ml-4 text-[#ff9494] bg-[#160505] p-[4px] font-light text-sm">
                  {errors.image.message}
                </span>
              )}
            </label>
            
            {/* Image Preview */}
            {previewUrl && (
              <div className="relative w-full h-40 rounded-lg overflow-hidden mb-2">
                <img 
                  src={previewUrl} 
                  alt="Preview" 
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => {
                    setSelectedImage(null);
                    setPreviewUrl("");
                    setValue("image", "");
                  }}
                  className="absolute top-2 right-2 bg-red-500/80 text-white p-1 rounded-full hover:bg-red-600 transition-colors"
                >
                  <i className="ri-close-line text-lg"></i>
                </button>
              </div>
            )}
            
            {/* File Input */}
            <div className="flex items-center gap-3">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="text-[#E4E4E4] text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-medium file:bg-[#2a2a2a] file:text-[#E4E4E4] hover:file:bg-[#3a3a3a]"
              />
            </div>

            {/* OR Divider */}
            <div className="flex items-center gap-2 my-2">
              <div className="flex-1 h-px bg-[#444444]"></div>
              <span className="text-[#888888] text-sm">OR</span>
              <div className="flex-1 h-px bg-[#444444]"></div>
            </div>

            {/* Image URL Input */}
            <input
              className="border-b border-[#d1d5db] p-2 text-[#E4E4E4] text-md focus:outline-none focus:border-[#6b6c6e] bg-transparent"
              type="text"
              {...register("image", { 
                required: !previewUrl ? "Image is required" : false 
              })}
              placeholder="Enter image URL..."
              onChange={(e) => {
                setValue("image", e.target.value);
                setPreviewUrl(e.target.value);
              }}
            />
          </div>

          {/* Description */}
          <div className="flex flex-col gap-1">
            <label className="font-normal text-sm flex items-center gap-4 text-[#E4E4E4]">
              Description:
              {errors.description && (
                <span className="text-[#ff9494] bg-[#160505] p-[4px] font-light text-sm">
                  {errors.description.message}
                </span>
              )}
            </label>
            <textarea
              className="border-b border-[#d1d5db] p-2 text-[#E4E4E4] text-md focus:outline-none focus:border-[#6b6c6e] bg-transparent min-h-[100px] resize-none"
              {...register("description", { 
                required: "Description is required",
                minLength: {
                  value: 20,
                  message: "Description should be at least 20 characters"
                }
              })}
              placeholder="Write your post description here..."
            />
          </div>

          {/* Hashtags */}
          <div className="flex flex-col gap-1">
            <label className="font-normal text-sm flex items-center gap-4 text-[#E4E4E4]">
              Hashtags:
              {errors.hashtags && (
                <span className="text-[#ff9494] bg-[#160505] p-[4px] font-light text-sm">
                  {errors.hashtags.message}
                </span>
              )}
            </label>
            <input
              className="border-b border-[#d1d5db] p-2 text-[#E4E4E4] text-md focus:outline-none focus:border-[#6b6c6e] bg-transparent"
              type="text"
              {...register("hashtags", { 
                required: "Hashtags are required",
                pattern: {
                  value: /^#[\w]+(?: #[\w]+)*$/,
                  message: "Format: #tag1 #tag2 #tag3"
                }
              })}
              placeholder="Eg. #technology #coding #life"
            />
            <p className="text-xs text-[#6b6c6e] mt-1">Separate hashtags with spaces</p>
          </div>

          {/* Category Dropdown */}
          <div className="flex flex-col gap-1">
            <label className="font-normal text-sm flex items-center gap-4 text-[#E4E4E4]">
              Category:
              {errors.category && (
                <span className="text-[#ff9494] bg-[#160505] p-[4px] font-light text-sm">
                  {errors.category.message}
                </span>
              )}
            </label>
            <select
              className="border-b border-[#d1d5db] p-2 text-[#E4E4E4] text-md focus:outline-none focus:border-[#6b6c6e] bg-transparent"
              {...register("category", { required: "Category is required" })}
            >
              <option value="" className="bg-[#1a1a1a]">Select a category</option>
              <option value="technology" className="bg-[#1a1a1a]">Technology</option>
              <option value="lifestyle" className="bg-[#1a1a1a]">Lifestyle</option>
              <option value="travel" className="bg-[#1a1a1a]">Travel</option>
              <option value="food" className="bg-[#1a1a1a]">Food</option>
              <option value="health" className="bg-[#1a1a1a]">Health</option>
              <option value="education" className="bg-[#1a1a1a]">Education</option>
              <option value="other" className="bg-[#1a1a1a]">Other</option>
            </select>
          </div>

          {/* Form Actions */}
          <div className="flex gap-3 mt-4">
            <button 
              type="submit"
              className="flex-1 bg-[#2a2a2a] text-[#E4E4E4] p-2 rounded-xl font-medium text-lg hover:bg-[#3a3a3a] transition-colors"
            >
              {editingPost ? "Update Post" : "Publish Post"}
            </button>
            
            {editingPost && (
              <button 
                type="button"
                onClick={handleCancel}
                className="px-6 bg-transparent text-[#E4E4E4] p-2 rounded-xl font-medium text-lg border border-[#2a2a2a] hover:bg-[#2a2a2a] transition-colors"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddPostForm;