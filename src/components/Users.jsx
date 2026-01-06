import { useState } from "react";
import { Link, useLoaderData } from "react-router-dom";
import Swal from "sweetalert2";

const Users = () => {
  const loader = useLoaderData();
  const [info, setInfo] = useState(loader);
console.log(info);

  const handleDelet = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        
        fetch(`http://localhost:5000/users/${id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount > 0) {
              Swal.fire("Deleted!", "User has been deleted.", "success");
              const remaining = info.filter((item) => item._id !== id);
              setInfo(remaining);
            }
          });
      }
    });
  };

  return (
    <div className="p-4">

      {/* ================= DESKTOP TABLE ================= */}
      <div className="hidden sm:block">
        <table className="w-full border border-collapse">
          <thead className="bg-gray-200">
            <tr>
              <th className="border p-2">#</th>
              <th className="border p-2">Name</th>
              <th className="border p-2">Email</th>
              <th className="border p-2">Created At</th>
              <th className="border p-2">Last Login</th>
              <th className="border p-2">Action</th>
            </tr>
          </thead>

          <tbody>
            {info.map((item, index) => (
              <tr key={item._id} className="text-center">
                <td className="border p-2">{index + 1}</td>
                <td className="border p-2">{item.name}</td>
                <td className="border p-2 break-all">{item.email}</td>
                <td className="border p-2">
                  {item.createTime || "N/A"}
                </td>
                <td className="border p-2">
                  {item.lastSignInTime|| "N/A"}
                </td>
                <td className="border p-2 space-x-2 flex justify-center">
                
                  <button
                    onClick={() => handleDelet(item._id)}
                    className="px-2 py-1 bg-red-500 text-white rounded"
                  >
                    X
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ================= MOBILE STACK ================= */}
      <div className="sm:hidden space-y-4">
        {info.map((item, index) => (
          <div
            key={item._id}
            className="border rounded-lg p-4 shadow-sm space-y-2"
          >
            <p><span className="font-semibold">#:</span> {index + 1}</p>
            <p><span className="font-semibold">Name:</span> {item.name}</p>
            <p className="break-all">
              <span className="font-semibold">Email:</span> {item.email}
            </p>
            <p>
              <span className="font-semibold">Created:</span>{" "}
              {/* {item.createdAt || "N/A"} */}
              {item.createTime || "N/A"}

            </p>
            <p>
              <span className="font-semibold">Last Login:</span>{" "}
              {item.lastSignInTime || "N/A"}
            </p>

            <div className="flex gap-2 pt-2">
              
              <button
                onClick={() => handleDelet(item._id)}
                className="flex-1 bg-red-500 text-white py-1 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-center my-6">


  </div>

    </div>
  );
};

export default Users;
