import { useContext } from "react";
import { Link,useNavigate } from "react-router-dom";
import { authContext } from "../provider/AuthProvider";

const SignIn = () => {
const navigate = useNavigate();

  const {loginUser} = useContext(authContext)
  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;
    loginUser(email,password)
    .then(res => {
      console.log(res.user);
          const lastSignInTime = res?.user?.metadata?.lastSignInTime;
          const infSignIn = {email,lastSignInTime}
              fetch('http://localhost:5000/users', {
      method : "PATCH",
      headers : {
        'content-type' : 'application/json'
      },
      body : JSON.stringify(infSignIn)
    })
    .then(res => res.json())
    .then(data => {
      console.log(data);
      navigate('/users')
      
    })

    })
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold text-center mb-6">
          Sign In
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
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
              placeholder="Enter your password"
              className="w-full border px-3 py-2 rounded"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
          >
            Sign In
          </button>
        </form>
        <p className="text-center text-sm mt-4">
  Don’t have an account?{" "}
  <Link to="/signUp" className="text-blue-600 hover:underline">
    Sign Up
  </Link>
</p>

      </div>
      

    </div>
  );
};

export default SignIn;
