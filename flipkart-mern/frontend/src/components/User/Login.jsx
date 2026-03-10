import { useState } from "react";
import TextField from "@mui/material/TextField";
import { Link, useNavigate } from "react-router-dom";
import { useSnackbar } from "notistack";
import BackdropLoader from "../Layouts/BackdropLoader";
import MetaData from "../Layouts/MetaData";
import { FcGoogle } from "react-icons/fc";
import { FaFacebookF } from "react-icons/fa";

const Login = () => {

  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // LOGIN FUNCTION
  const handleLogin = (e) => {

    e.preventDefault();

    setLoading(true);

    setTimeout(() => {

      const user = {
        name: "Anusuya",
        email: email
      };

      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("token", "123456");

      setLoading(false);

      enqueueSnackbar("Login Successful", {
        variant: "success"
      });

      navigate("/");
      window.location.reload();

    }, 800);

  };

  // SOCIAL LOGIN
  const handleSocialLogin = (provider) => {

    setLoading(true);

    setTimeout(() => {

      const user = {
        name: provider === "google" ? "Google User" : "Facebook User",
        email:
          provider === "google"
            ? "googleuser@gmail.com"
            : "fbuser@gmail.com"
      };

      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("token", "123456");

      setLoading(false);

      enqueueSnackbar(`Login with ${provider} successful`, {
        variant: "success"
      });

      navigate("/");
      window.location.reload();

    }, 800);

  };

  return (
    <>
      <MetaData title="Login | Flipkart" />

      {loading && <BackdropLoader />}

      <main className="w-full mt-12 sm:pt-20 sm:mt-0">

        <div className="flex sm:w-4/6 sm:mt-4 m-auto mb-7 bg-white shadow-lg rounded-md overflow-hidden">

          {/* LEFT SIDE */}
          <div className="bg-primary-blue p-10 hidden sm:flex flex-col gap-4 w-2/5 items-center justify-center">

            <h1 className="text-white text-3xl font-medium">
              Login
            </h1>

            <p className="text-gray-200 text-center">
              Get access to your Orders, Wishlist and Recommendations
            </p>

            <img
              src="https://static-assets-web.flixcart.com/www/linchpin/fk-cp-zion/img/login_img_c4a81e.png"
              alt="login"
              className="w-64"
            />

          </div>

          {/* RIGHT SIDE */}
          <div className="flex-1 p-6 sm:p-10">

            <h2 className="text-center text-2xl font-medium mb-6">
              Login
            </h2>

            <form onSubmit={handleLogin}>

              <div className="flex flex-col gap-4">

                <TextField
                  label="Email"
                  type="email"
                  fullWidth
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />

                <TextField
                  label="Password"
                  type="password"
                  fullWidth
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />

                {/* FORGOT PASSWORD */}
                <Link
                  to="/password/forgot"
                  className="text-sm text-primary-blue text-right"
                >
                  Forgot Password?
                </Link>

                <button
                  type="submit"
                  className="bg-primary-orange text-white py-3 rounded-sm shadow hover:shadow-lg"
                >
                  Login
                </button>

              </div>

            </form>

            {/* SOCIAL LOGIN */}

            <div className="flex flex-col gap-3 mt-6">

              <button
                onClick={() => handleSocialLogin("google")}
                className="flex items-center justify-center gap-2 border py-2 rounded shadow"
              >
                <FcGoogle size={20} />
                Login with Google
              </button>

              <button
                onClick={() => handleSocialLogin("facebook")}
                className="flex items-center justify-center gap-2 border py-2 rounded shadow text-blue-700"
              >
                <FaFacebookF size={20} />
                Login with Facebook
              </button>

            </div>

            <Link
              to="/register"
              className="text-primary-blue block text-center mt-6 text-sm font-medium"
            >
              New to Flipkart? Create an account
            </Link>

          </div>

        </div>

      </main>
    </>
  );

};

export default Login;