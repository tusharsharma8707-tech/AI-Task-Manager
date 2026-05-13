import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {

    const navigate = useNavigate();

    const [isSignup, setIsSignup] = useState(false);

    const [name, setName] = useState("");

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const submitHandler = async () => {

        try {

            const url = isSignup
                ? "http://localhost:8000/api/auth/signup"
                : "http://localhost:8000/api/auth/login";

            const payload = isSignup
                ? { name, email, password }
                : { email, password };

            const res = await axios.post(
                url,
                payload
            );

            if(!isSignup){

                localStorage.setItem(
                    "token",
                    res.data.token
                );

                navigate("/dashboard");
            }

            alert(
                isSignup
                ? "Signup Successful"
                : "Login Successful"
            );

        } catch(error){

            alert(error.response.data.message);

        }

    };

    return (

        <div style={{
            padding: "40px"
        }}>

            <h2>
                {
                    isSignup
                    ? "Signup"
                    : "Login"
                }
            </h2>

            {
                isSignup &&
                <>
                    <input
                        placeholder="Name"
                        onChange={(e)=>
                            setName(e.target.value)
                        }
                    />

                    <br /><br />
                </>
            }

            <input
                placeholder="Email"
                onChange={(e)=>
                    setEmail(e.target.value)
                }
            />

            <br /><br />

            <input
                type="password"
                placeholder="Password"
                onChange={(e)=>
                    setPassword(e.target.value)
                }
            />

            <br /><br />

            <button onClick={submitHandler}>
                {
                    isSignup
                    ? "Signup"
                    : "Login"
                }
            </button>

            <br /><br />

            <button
                onClick={()=>
                    setIsSignup(!isSignup)
                }
            >
                Switch to {
                    isSignup
                    ? "Login"
                    : "Signup"
                }
            </button>

        </div>

    );

}

export default Login;