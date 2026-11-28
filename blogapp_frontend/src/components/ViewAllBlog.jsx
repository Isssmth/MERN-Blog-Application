

import { useEffect, useState } from "react";
import axios from "axios";

const ViewAllBlog = () => {

    const [blogs, setBlogs] = useState([]);

    const fetchBlogs = async () => {
         const token = localStorage.getItem("token");

        await axios.get(
            "http://localhost:5000/api/user/viewAllBlogs",
            {
    headers: {
      token: token
    }
   }
        )

        .then((res) => {

            console.log(res.data);

            setBlogs(res.data.data);

        })

        .catch((err) => {

            console.log(err.response?.data);

            alert(
                err.response?.data?.message ||
                "Error fetching blogs"
            );

        });

    };

    useEffect(() => {

        fetchBlogs();

    }, []);

    return (

        <div className="container mt-5">

            <h2 className="text-center mb-5">
                All Blogs
            </h2>

            <div className="row">

                {blogs.length > 0 ? (

                    blogs.map((value) => (

                        <div
                            className="col-md-4 mb-4"
                            key={value._id}
                        >

                            <div className="card shadow h-100">

                                <img
    src={`http://localhost:5000${value.imageURL}`}
    className="card-img-top"
    alt="blog"
    style={{
        height: "250px",
        objectFit: "cover"
    }}
    onError={(e) => {
        console.log("Image failed:", e.target.src);
    }}
/>

                                <div className="card-body">

                                    <h4 className="card-title">
                                        {value.title}
                                    </h4>

                                    <p className="card-text">
                                        {value.description}
                                    </p>

                                    <hr />

                                    <p>
                                        <b>Author :</b>{" "}
                                        {
                                            value.userID?.name
                                        }
                                    </p>

                                    <p>
                                        <b>Email :</b>{" "}
                                        {
                                            value.userID?.email
                                        }
                                    </p>

                                </div>

                            </div>

                        </div>

                    ))

                ) : (

                    <h4 className="text-center">
                        No Blogs Found
                    </h4>

                )}

            </div>

        </div>

    );

};

export default ViewAllBlog;