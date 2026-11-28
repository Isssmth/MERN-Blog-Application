

import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Blog = () => {

    const navigate = useNavigate();

    const [input, changeInput] = useState({

        title: "",
        description: ""

    });

    const [image, setImage] = useState(null);

    const inputHandler = (e) => {

        changeInput({

            ...input,

            [e.target.name]: e.target.value

        });

    };

    const addBlog = async () => {

        const formData = new FormData();

        formData.append(
            "title",
            input.title
        );

        formData.append(
            "description",
            input.description
        );

        formData.append(
            "image",
            image
        );

        const token = localStorage.getItem("token");

        await axios.post(

            "http://localhost:5000/api/user/blog",

            formData,

            {
                headers: {

                    token: token,

                    "Content-Type":
                    "multipart/form-data"

                }
            }

        )

        .then((res) => {

            console.log(res.data);

            alert(res.data.message);

            navigate("/viewallblog");

        })

        .catch((err) => {

            console.log(err.response?.data);

            alert(

                err.response?.data?.message ||

                "Error adding blog"

            );

        });

    };

    return (

        <div>

            <div
                className="container mt-5 p-5 border shadow rounded"
                style={{ maxWidth: "700px" }}
            >

                <h3 className="text-center mb-4">
                    Add Blog
                </h3>

                <div className="row g-3">

                    <div className="col-12">

                        <label className="form-label">
                            Title
                        </label>

                        <input
                            type="text"
                            name="title"
                            value={input.title}
                            onChange={inputHandler}
                            className="form-control"
                        />

                    </div>

                    <div className="col-12">

                        <label className="form-label">
                            Description
                        </label>

                        <textarea
                            name="description"
                            value={input.description}
                            onChange={inputHandler}
                            className="form-control"
                            rows="5"
                        />

                    </div>

                    <div className="col-12">

                        <label className="form-label">
                            Upload Image
                        </label>

                        <input
                            type="file"
                            className="form-control"
                            onChange={(e) =>
                                setImage(
                                    e.target.files[0]
                                )
                            }
                        />

                    </div>

                    <div className="col-12">

                        <button
                            className="btn btn-primary w-100"
                            onClick={addBlog}
                        >
                            Add Blog
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default Blog;