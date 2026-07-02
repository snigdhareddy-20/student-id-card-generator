import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-900 text-white px-8 py-4 flex justify-between items-center">

      <h1 className="text-2xl font-bold">
        EduCard Generator
      </h1>

      <div className="space-x-5">

        <Link to="/">Home</Link>

        <Link
          to="/login"
          className="bg-cyan-500 px-4 py-2 rounded-lg"
        >
          Login
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;