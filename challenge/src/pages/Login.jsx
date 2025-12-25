import { Link } from "react-router-dom";

const Login = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black text-white">
      
      <div className="w-full max-w-md px-8 py-10">
        
        {/* Heading */}
        <h1 className="text-3xl font-semibold mb-2">Welcome back</h1>
        <p className="text-gray-400 mb-8">Sign in to continue</p>

        {/* Form */}
        <form className="space-y-6">
          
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
              placeholder="Enter your password"
              className="w-full bg-transparent border-b border-gray-600 focus:border-white outline-none py-2 text-white"
            />
          </div>

          {/* Remember & Forgot */}
          <div className="flex justify-between items-center text-sm text-gray-400">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="accent-white" />
              Remember me
            </label>
            <Link to="/forgot-password" className="hover:text-white">
              Forgot password?
            </Link>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-white text-black py-3 rounded-md font-semibold hover:bg-gray-200 transition"
          >
            Sign In
          </button>
        </form>

        {/* Sign up */}
        <p className="text-center text-gray-400 mt-6">
          Don’t have an account?{" "}
          <Link to="/register" className="text-white font-medium hover:underline">
            Sign up
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Login;
