import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {

    const navigate = useNavigate();
   useEffect(() => {

    const token = localStorage.getItem("token");

    if (token) {
        navigate("/");
    }

}, []);

    const [input, changeInput] = useState({
        email: "",
        password: ""
    });

    const inputHandler = (e) => {
        changeInput({
            ...input,
            [e.target.name]: e.target.value
        });
    };

    const loginUser = async () => {

        console.log(input);

        await axios.post("http://localhost:5000/api/auth/login", input)
            .then((res) => {

                console.log(res.data);

                
                localStorage.setItem("token", res.data.token);
                localStorage.setItem("role", res.data.role);
                localStorage.setItem("userId", res.data.userId);

                alert(res.data.message);

                
                    navigate("/");

               
                  
                

                 

            })
            .catch((err) => {

                console.log(err.response?.data);

                alert(err.response?.data?.message || "Login Failed");

            });

    };

    return (
        <div>
            <div
                className="container mt-5 p-5 border shadow rounded"
                style={{ maxWidth: "600px" }}
            >

                <h3 className="text-center mb-4 text-danger">
                    Login
                </h3>

                <div className="row g-3">

                    <div className="col-12">
                        <label className="form-label">
                            Email
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={input.email}
                            onChange={inputHandler}
                            className="form-control"
                        />
                    </div>

                    <div className="col-12">
                        <label className="form-label">
                            Password
                        </label>

                        <input
                            type="password"
                            name="password"
                            value={input.password}
                            onChange={inputHandler}
                            className="form-control"
                        />
                    </div>

                    <div className="col-12">
                        <button
                            className="btn btn-primary w-100"
                            onClick={loginUser}
                        >
                            Login
                        </button>
                    </div>

                </div>

            </div>
        </div>
    );
};

export default Login;