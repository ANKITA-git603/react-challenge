import { Link } from "react-router-dom";

const Register = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black text-white">
      
      <div className="w-full max-w-md px-8 py-10">
        
        {/* Heading */}
        <h1 className="text-3xl font-semibold mb-2">Create Account</h1>
        <p className="text-gray-400 mb-8">
          Sign up to get started
        </p>

        {/* Form */}
        <form className="space-y-6">
          
          {/* Name */}
          <div>
            <label className="text-sm text-gray-400">Full Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full bg-transparent border-b border-gray-600 focus:border-white outline-none py-2 text-white"
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-sm text-gray-400">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-transparent border-b border-gray-600 focus:border-white outline-none py-2 text-white"
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-sm text-gray-400">Password</label>
            <input
              type="password"
              placeholder="Create a password"
              className="w-full bg-transparent border-b border-gray-600 focus:border-white outline-none py-2 text-white"
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label className="text-sm text-gray-400">Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm password"
              className="w-full bg-transparent border-b border-gray-600 focus:border-white outline-none py-2 text-white"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-white text-black py-3 rounded-md font-semibold hover:bg-gray-200 transition"
          >
            Sign Up
          </button>
        </form>

        {/* Login link */}
        <p className="text-center text-gray-400 mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-white font-medium hover:underline">
            Sign in
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Register;
