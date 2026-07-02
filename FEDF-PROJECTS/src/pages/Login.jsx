import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-900 to-cyan-600">

      <div className="bg-white p-10 rounded-2xl shadow-2xl w-[400px]">

        <h1 className="text-4xl font-bold text-center text-blue-900">
          Login
        </h1>

        <form className="mt-8">

          <input
            type="email"
            placeholder="Enter Email"
            className="w-full border p-3 rounded-lg mb-5"
          />

          <input
            type="password"
            placeholder="Enter Password"
            className="w-full border p-3 rounded-lg"
          />

          <button
            type="submit"
            className="w-full bg-blue-900 text-white py-3 rounded-lg mt-6"
          >
            Login
          </button>

        </form>

        <p className="mt-5 text-center">

          <Link to="/" className="text-cyan-600">
            Back to Home
          </Link>

        </p>

      </div>

    </div>
  );
}

export default Login;