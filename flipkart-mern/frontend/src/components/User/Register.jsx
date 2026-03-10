import { useState } from 'react';
import TextField from '@mui/material/TextField';
import Avatar from '@mui/material/Avatar';
import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import { useSnackbar } from 'notistack';
import { Link, useNavigate } from 'react-router-dom';
import BackdropLoader from '../Layouts/BackdropLoader';
import MetaData from '../Layouts/MetaData';
import FormSidebar from './FormSidebar';
import { FcGoogle } from 'react-icons/fc';
import { FaFacebookF } from 'react-icons/fa';

const Register = () => {
    const navigate = useNavigate();
    const { enqueueSnackbar } = useSnackbar();

    const [user, setUser] = useState({
        name: "",
        email: "",
        gender: "",
        password: "",
        cpassword: "",
    });

    const { name, email, gender, password, cpassword } = user;

    const [avatarPreview, setAvatarPreview] = useState("https://via.placeholder.com/56");
    const [loading, setLoading] = useState(false);

    const handleDataChange = (e) => {
        if (e.target.name === "avatar") {
            const reader = new FileReader();
            reader.onload = () => {
                if (reader.readyState === 2) setAvatarPreview(reader.result);
            };
            reader.readAsDataURL(e.target.files[0]);
        } else {
            setUser({ ...user, [e.target.name]: e.target.value });
        }
    };

    const handleRegister = (e) => {
        e.preventDefault();

        if (password.length < 8) {
            enqueueSnackbar("Password length must be at least 8 characters", { variant: "warning" });
            return;
        }
        if (password !== cpassword) {
            enqueueSnackbar("Passwords do not match", { variant: "error" });
            return;
        }

        setLoading(true);
        setTimeout(() => {
            setLoading(false);

            const registeredUser = { name, email, gender, avatar: avatarPreview };
            localStorage.setItem("user", JSON.stringify(registeredUser));
            localStorage.setItem("token", "faketoken123"); // save fake token

            enqueueSnackbar("Registration Successful", { variant: "success" });

            // Auto-login and redirect to home
            navigate("/");
        }, 1000);
    };

    const handleSocialRegister = (provider) => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            const socialUser = {
                name: provider === 'google' ? 'Google User' : 'Facebook User',
                email: provider === 'google' ? 'googleuser@gmail.com' : 'fbuser@gmail.com',
                avatar: avatarPreview,
            };
            localStorage.setItem("user", JSON.stringify(socialUser));
            localStorage.setItem("token", "faketoken123");

            enqueueSnackbar(`Signed up with ${provider}`, { variant: "success" });
            navigate("/");
        }, 1000);
    };

    return (
        <>
            <MetaData title="Register | Flipkart" />
            {loading && <BackdropLoader />}

            <main className="w-full mt-12 sm:pt-20 sm:mt-0">
                <div className="flex sm:w-4/6 sm:mt-4 m-auto mb-7 bg-white shadow-lg rounded-md overflow-hidden">
                    <FormSidebar
                        title="Looks like you're new here!"
                        tag="Sign up with your email to get started"
                    />

                    <div className="flex-1 overflow-hidden p-5 sm:p-10">
                        <h2 className="text-center text-2xl font-medium mb-6 text-gray-800">Register</h2>

                        <form onSubmit={handleRegister} className="flex flex-col gap-4 items-start">
                            <TextField fullWidth label="Full Name" name="name" value={name} onChange={handleDataChange} required />
                            <TextField fullWidth label="Email" type="email" name="email" value={email} onChange={handleDataChange} required />

                            <div className="flex gap-4 items-center">
                                <h2 className="text-md">Your Gender :</h2>
                                <RadioGroup row name="gender" value={gender} onChange={handleDataChange}>
                                    <FormControlLabel value="male" control={<Radio required />} label="Male" />
                                    <FormControlLabel value="female" control={<Radio required />} label="Female" />
                                </RadioGroup>
                            </div>

                            <TextField fullWidth label="Password" type="password" name="password" value={password} onChange={handleDataChange} required />
                            <TextField fullWidth label="Confirm Password" type="password" name="cpassword" value={cpassword} onChange={handleDataChange} required />

                            <div className="flex items-center gap-3">
                                <Avatar src={avatarPreview} alt="Avatar Preview" sx={{ width: 56, height: 56 }} />
                                <label className="rounded font-medium bg-gray-400 text-center cursor-pointer text-white w-full py-2 px-2.5 shadow hover:shadow-lg">
                                    <input type="file" name="avatar" accept="image/*" onChange={handleDataChange} className="hidden" />
                                    Choose File
                                </label>
                            </div>

                            <button type="submit" className="text-white py-3 w-full bg-primary-orange shadow hover:shadow-lg rounded-sm font-medium">
                                Signup
                            </button>
                        </form>

                        {/* Social Signup */}
                        <div className="flex flex-col gap-3 my-4">
                            <button onClick={() => handleSocialRegister('google')} className="flex items-center justify-center gap-2 py-2 w-full border rounded shadow hover:shadow-md font-medium">
                                <FcGoogle size={20} /> Sign up with Google
                            </button>
                            <button onClick={() => handleSocialRegister('facebook')} className="flex items-center justify-center gap-2 py-2 w-full border rounded shadow hover:shadow-md font-medium text-blue-700">
                                <FaFacebookF size={20} /> Sign up with Facebook
                            </button>
                        </div>

                        <Link to="/login" className="font-medium text-sm text-primary-blue block text-center mt-2">
                            Existing User? Log in
                        </Link>
                    </div>
                </div>
            </main>
        </>
    );
};

export default Register;