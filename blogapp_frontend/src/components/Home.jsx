

const Home = () => {

    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    return (
        <div>

            

            <div className="container text-center mt-5">

                <h1 className="display-3 fw-bold text-primary">
                    Welcome to BlogApp
                </h1>

                <p className="lead mt-4">
                    Share your thoughts, discover blogs, and connect with people.
                </p>

                {!token && (
                    <div className="mt-5">

                        <h4 className="mb-4">
                            Get Started
                        </h4>

                        <p>
                            Register if you're new, or login if you already have an account.
                        </p>

                    </div>
                )}

                {token && role === "admin" && (

                    <div className="mt-5">

                        <h3 className="text-success">
                            Welcome Admin! 
                        </h3>

                        <p>
                            You can manage users and view all blogs using the navigation bar.
                        </p>

                    </div>

                )}

                {token && role === "user" && (

                    <div className="mt-5">

                        <h3 className="text-success">
                            Welcome Back! 
                        </h3>

                        <p>
                            View blogs, add your own blogs, or edit your profile from the navigation bar.
                        </p>

                    </div>

                )}

            </div>

        </div>
    );
};

export default Home;