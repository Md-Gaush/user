import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import axios from "axios";
import { FaRegEdit } from "react-icons/fa";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { MdDeleteForever } from "react-icons/md";
import { FaArrowLeft } from "react-icons/fa6";

const UserDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [edit, setEdit] = useState(true);
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  useEffect(() => {
    const fetchApi = async () => {
      try {
        const res = await axios.get(
          `https://jsonplaceholder.typicode.com/users/${id}`
        );
        console.log("check1", res?.data);
        setUser(res?.data);
        setFormData({ name: res?.data?.name, email: res?.data?.email });
      } catch (error) {
        console.log(error);
      }
    };
    fetchApi();
  }, [id]);

  const handleUpdate = () => {
    setEdit(!edit);
  };

  const handleFormData = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleUpdateSubmit = (e) => {
    e.preventDefault();
    const updatedData = { ...user, ...formData };
    setUser(updatedData);
    setEdit(!edit);
    const fetchApi = async () => {
      try {
        const res = await axios.put(
          `https://jsonplaceholder.typicode.com/users/${id}`,
          updatedData
        );
      } catch (error) {
        console.log(error);
      }
    };
  };

  const handleDeleteUser = async () => {
    try {
      await axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`);

      navigate(-1); // go back after delete
    } catch (error) {
      console.log(error);
    }
  };

  if (!user) return <p>Loading...</p>;
  return (
    <div className="max-w-3xl mx-auto shadow-xl mt-20 transition-all bg-gray-200 flex flex-col items-center justify-between p-4 space-y-4">
      <div className="w-full flex items-center justify-between">
        <FaArrowLeft
          size={24}
          className="cursor-pointer"
          onClick={() => navigate(-1)}
        />

        <h2 className="text-xl font-semibold text-center">User Details</h2>

        <div className="w-6" />
      </div>
      <h1 className="text-lg ">
        {edit ? (
          <>
            <div className="flex flex-col items-center space-y-2">
              <p className="">
                Name:{}
                <span> {user?.name}</span>{" "}
              </p>
              <p className="">
                Email:{}
                <span> {user?.email}</span>{" "}
              </p>
              <div className="flex gap-6 m-4">
                <FaRegEdit
                  size="28"
                  onClick={handleUpdate}
                  className="cursor-pointer"
                />
                <MdDeleteForever
                  size="34"
                  className="cursor-pointer"
                  onClick={handleDeleteUser}
                />
              </div>
            </div>
          </>
        ) : (
          <>
            <form
              className=" mt-6 bg-white shadow-lg rounded-2xl p-6 space-y-5"
              onSubmit={handleUpdateSubmit}
            >
              <div>
                <Label>Name</Label>
                <Input
                  className="bg-white"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleFormData}
                  required
                />
              </div>
              <div>
                <Label>Email</Label>
                <Input
                  className="bg-white"
                  type="text"
                  name="email"
                  value={formData.email}
                  onChange={handleFormData}
                  required
                />
              </div>
              <Button type="submit">Submit</Button>
            </form>
          </>
        )}
      </h1>
    </div>
  );
};

export default UserDetails;
