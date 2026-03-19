import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

const AddUserForm = ({setToggle, refreshUsers, editingUser, setEditingUser, onUpdate}) => {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (editingUser) {
      setValue("name", editingUser.name);
      setValue("image", editingUser.image);
      setValue("email", editingUser.email);
      setValue("designation", editingUser.designation);
      setValue("mobile", editingUser.mobile);
      setValue("role", editingUser.role);
    } else {
      reset();
    }
  }, [editingUser, setValue, reset]);

  const handleFormSubmit = (data) => {
    if (editingUser) {
      const updatedUser = {
        ...data,
        id: editingUser.id,
      };
      onUpdate(updatedUser);
    } else {
      const existingUsers = JSON.parse(localStorage.getItem("users")) || [];
      const nextId = existingUsers.length > 0 
        ? Math.max(...existingUsers.map(user => user.id)) + 1 
        : 1;
      const newUser = {
        ...data,
        id: nextId,
      };
      const updatedUsers = [...existingUsers, newUser];
      localStorage.setItem("users", JSON.stringify(updatedUsers));
      reset();
      setToggle(prev => !prev);
      refreshUsers();
    }
  };

  const handleCancel = () => {
    setEditingUser(null);
    reset();
    setToggle(prev => !prev);
  };

  console.log(errors);
  return (
    <div className="h-full w-full flex justify-center items-center ">
      <div className="w-full max-w-md flex flex-col gap-6  rounded-2xl  p-8 sm:p-10">
        <div className="font-medium text-2xl flex flex-col text-[#f0f0f0]">
          {editingUser ? "Edit User" : "Basic Details"}
          <span className="font-normal text-sm text-[#6b6c6e] ">
            {editingUser 
              ? "Update the user information below." 
              : "Fill in your employment information to get started."}
          </span>
        </div>

        <form
          action=""
          onSubmit={handleSubmit(handleFormSubmit)}
          className="flex flex-col gap-4"
        >
          <div className="flex flex-col gap-1">
            <label
              htmlFor=""
              className="font-normal text-sm flex items-center gap-4 text-[#E4E4E4] "
            >
              Employee Name:
              {errors.name && (
                <span className="text-[#ff9494] bg-[#160505] p-[4px] font-light  text-sm">
                  {errors.name.message}
                </span>
              )}
            </label>
            <input
              className="border-b border-[#d1d5db] p-2 text-[#E4E4E4] text-md "
              type="text"
              {...register("name", { required: "Employee name is required" })}
              placeholder="Eg. John Doe"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label
              htmlFor=""
              className="font-normal text-sm flex items-center gap-4 text-[#E4E4E4] "
            >
              Image Url:
              {errors.image && (
                <span className="text-[#ff9494] bg-[#160505] p-[4px] font-light  text-sm">
                  {errors.image.message}
                </span>
              )}
            </label>
            <input
              className="border-b border-[#d1d5db] p-2 text-[#E4E4E4] text-md "
              type="text"
              {...register("image", { required: "Employee Profile is required" })}
              placeholder="Eg. https://plus.unsplash.com/..."
            />
          </div>
          <div className="flex flex-col gap-1">
            <label
              htmlFor=""
              className="font-normal text-sm flex items-center gap-4 text-[#E4E4E4]"
            >
              Employee Email:
              {errors.email && (
                <span className="text-[#ff9494] bg-[#160505] p-[4px] font-light  text-sm">
                  {errors.email.message}
                </span>
              )}
            </label>
            <input
              type="email"
              className="border-b border-[#d1d5db] p-2 text-[#E4E4E4] text-md"
              {...register("email", {
                required: "Employee Email is required",
                pattern: {
                  value: "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$",
                  message: "Please Enter valid email",
                },
              })}
              placeholder="Eg. johndoe@gmail.com"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label
              htmlFor=""
              className="font-normal text-sm flex items-center gap-4 text-[#E4E4E4] "
            >
              Employee designation:
              {errors.designation && (
                <span className="text-[#ff9494] bg-[#160505] p-[4px] font-light  text-sm">
                  {errors.designation.message}
                </span>
              )}
            </label>
            <input
              type="text"
              className="border-b border-[#d1d5db] p-2 text-[#E4E4E4] text-md"
              {...register("designation", {
                required: "Employee Designation is required",
              })}
              placeholder="Eg. IT Development"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor=""
              className="font-normal text-sm flex items-center gap-4 text-[#E4E4E4]"
            >
              Employee mobile:
              {errors.mobile && (
                <span className="text-[#ff9494] bg-[#160505] p-[4px] font-light  text-sm">
                  {errors.mobile.message}
                </span>
              )}
            </label>
            <input
              className="border-b border-[#d1d5db] p-2 text-[#E4E4E4] text-md"
              type="number"
              {...register("mobile", {
                required: "Employee mobile is required",
                minLength: {
                  value: 10,
                  message: "Minimum should be 10 digits",
                },
                maxLength: {
                  value: 10,
                  message: "Maximum should be 10 digits",
                },
              })}
              placeholder="Eg. 7738XXXX80"
            />
          </div>
          <div className="flex justify-between bg-[#2a2a2a] p-1 rounded-lg">
            <label
              className={`flex-1 text-center py-2 rounded-lg cursor-pointer ${
                watch("role") === "manager"
                  ? "bg-white text-black"
                  : "text-[#E4E4E4]"
              }`}
            >
              <input
                type="radio"
                value="manager"
                {...register("role", { required: "Employee role is required" })}
                className="hidden"
              />
              Manager
            </label>

            <label
              className={`flex-1 text-center py-2 rounded-lg cursor-pointer ${
                watch("role") === "employee"
                  ? "bg-white text-black"
                  : "text-[#E4E4E4]"
              }`}
            >
              <input
                type="radio"
                value="employee"
                {...register("role", { required: "Employee role is required" })}
                className="hidden"
              />
              Employee
            </label>
          </div>
          {errors.role && (
            <p className="text-[#ff9494] bg-[#160505] p-[4px] font-light  text-sm">
              {errors.role.message}
            </p>
          )}
          <div className="flex gap-3">
            <button className="flex-1 bg-[#2a2a2a] text-[#E4E4E4] p-2 rounded-xl font-medium text-lg">
              {editingUser ? "Update User" : "Submit"}
            </button>
            {editingUser && (
              <button 
                type="button"
                onClick={handleCancel}
                className="px-4 bg-transparent text-[#E4E4E4] p-2 rounded-xl font-medium text-lg border border-[#2a2a2a]"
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

export default AddUserForm;