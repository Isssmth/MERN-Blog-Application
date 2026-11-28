import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {

  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const userId = localStorage.getItem("userId");

  const logout = () => {

    localStorage.clear();

    navigate("/login");

  };

  return (

    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">

      <div className="container">

        <Link className="navbar-brand fw-bold text-warning fs-3" to="/">
          BlogApp
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">

          <div className="navbar-nav ms-auto align-items-center">

            {/* Always Visible */}
            <Link className="nav-link mx-2" to="/">
              Home
            </Link>

            {/* Before Login */}
            {!token && (
              <>
                <Link className="nav-link mx-2" to="/register">
                  Register
                </Link>

                <Link className="nav-link mx-2" to="/login">
                  Login
                </Link>
              </>
            )}

            {/* User Navbar */}
            {token && role === "user" && (
              <>
                <Link className="nav-link mx-2" to="/viewallblog">
                  View Blogs
                </Link>

                <Link className="nav-link mx-2" to="/addblog">
                  Add Blog
                </Link>

                <Link
                  className="nav-link mx-2"
                  to={`/updateUser/${userId}`}
                >
                  Edit Profile
                </Link>

                <button
                  className="btn btn-danger ms-3"
                  onClick={logout}
                >
                  Logout
                </button>
              </>
            )}

            {/* Admin Navbar */}
            {token && role === "admin" && (
              <>
                <Link className="nav-link mx-2" to="/viewAllUser">
                  View Users
                </Link>

                <Link className="nav-link mx-2" to="/viewallblog">
                  View Blogs
                </Link>

                <button
                  className="btn btn-danger ms-3"
                  onClick={logout}
                >
                  Logout
                </button>
              </>
            )}

          </div>

        </div>

      </div>

    </nav>

  );
};

export default Navbar;