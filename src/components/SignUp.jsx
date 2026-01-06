import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authContext } from "../provider/AuthProvider";

const SignUp = () => {

  const {createUser} = useContext(authContext)
const navigate = useNavigate();
const handleSubmit = (e) => {
  e.preventDefault();

  const form = e.target;
  const name = form.name.value;
  const email = form.email.value;
  const password = form.password.value;
  createUser(email, password)
  .then(res => {
    console.log(res.user);
    const createTime = res?.user?.metadata?.creationTime;
    const info = {name, email, createTime}
    fetch('http://localhost:5000/users', {
      method : "POST",
      headers : {
        'content-type' : 'application/json'
      },
      body : JSON.stringify(info)
    })
    .then(res => res.json())
    .then(data => {
      console.log(data);
      navigate('/users')
    })
  }).catch(error => {
    console.log(error);
    
  })
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold text-center mb-6">
          Create an Account
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 font-medium">Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              className="w-full border px-3 py-2 rounded"
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              className="w-full border px-3 py-2 rounded"
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter password"
              className="w-full border px-3 py-2 rounded"
              required
            />
          </div>

        
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            
            Sign Up
          </button>
        </form>
        <p className="text-center text-sm mt-4">
  Already have an account?{" "}
  <Link to="/signin" className="text-blue-600 hover:underline">
    Sign In
  </Link>
</p>

      </div>
      
    </div>
  );
};

export default SignUp;
