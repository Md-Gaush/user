import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PenBoxIcon, ViewIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Users = () => {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchApi = async () => {
      try {
        const res = await axios.get(
          "https://jsonplaceholder.typicode.com/users"
        );
        console.log("check", res?.data);
        setUsers(res?.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchApi();
  }, []);

  return (
    <div className="max-w-6xl mx-auto shadow-xl mt-20 transition-all bg-gray-400">
       
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className=''>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Edit</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
            {
                users.map((user)=>(
                    <TableRow key={user?.id}>
                    <TableCell>{user?.name}</TableCell>
                    <TableCell>{user?.email}</TableCell>
                    <TableCell >
                        <Button className="cursor-pointer hover:bg-gray-600"  onClick={() => navigate(`/details/${user?.id}`)}>View</Button>
                      
                    </TableCell>
                  </TableRow>
                ))
            }
          
        </TableBody>
      </Table>
    </div>
  );
};

export default Users;
