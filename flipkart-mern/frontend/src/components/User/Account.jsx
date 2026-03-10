// frontend/components/User/Account.jsx
import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import Sidebar from './Sidebar';
import Loader from '../Layouts/Loader';
import MinCategory from '../Layouts/MinCategory';
import MetaData from '../Layouts/MetaData';
import Avatar from '@mui/material/Avatar';

const Account = () => {
    const navigate = useNavigate();

    // Get user from Redux store
    const { user, loading } = useSelector((state) => state.user);

    useEffect(() => {
        if (!loading && !user) {
            navigate("/login"); // redirect if not logged in
        }
    }, [loading, user, navigate]);

    if (loading || !user) return <Loader />;

    const getLastName = () => {
        const nameArray = user.name.split(" ");
        return nameArray[nameArray.length - 1];
    };

    return (
        <>
            <MetaData title="My Profile" />
            <MinCategory />
            <main className="w-full mt-12 sm:mt-0">
                <div className="flex gap-3.5 sm:w-11/12 sm:mt-4 m-auto mb-7">
                    <Sidebar activeTab={"profile"} />

                    <div className="flex-1 overflow-hidden shadow bg-white p-6">
                        <div className="flex flex-col gap-12">

                            {/* Personal Info */}
                            <div className="flex flex-col gap-5">
                                <span className="font-medium text-lg">
                                    Personal Information
                                    <Link to="/account/update" className="text-sm text-primary-blue font-medium ml-8 cursor-pointer">Edit</Link>
                                </span>

                                <div className="flex flex-col sm:flex-row gap-3 items-center">
                                    <Avatar src={user.avatar || "https://via.placeholder.com/56"} alt="Avatar" sx={{ width: 56, height: 56 }} />
                                    <div className="flex flex-col sm:flex-row gap-3">
                                        <div className="flex flex-col gap-0.5 w-64 px-3 py-1.5 rounded-sm border bg-gray-100 cursor-not-allowed">
                                            <label className="text-xs text-gray-500">First Name</label>
                                            <input type="text" value={user.name.split(" ", 1)} disabled className="text-sm outline-none border-none text-gray-500" />
                                        </div>
                                        <div className="flex flex-col gap-0.5 w-64 px-3 py-1.5 rounded-sm border bg-gray-100 cursor-not-allowed">
                                            <label className="text-xs text-gray-500">Last Name</label>
                                            <input type="text" value={getLastName()} disabled className="text-sm outline-none border-none text-gray-500" />
                                        </div>
                                    </div>
                                </div>

                                {/* Gender */}
                                <div className="flex items-center gap-8">
                                    <div className="flex items-center gap-4">
                                        <input type="radio" checked={user.gender === "male"} disabled />
                                        <label>Male</label>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <input type="radio" checked={user.gender === "female"} disabled />
                                        <label>Female</label>
                                    </div>
                                </div>
                            </div>

                            {/* Email */}
                            <div className="flex flex-col gap-5">
                                <span className="font-medium text-lg">
                                    Email Address
                                    <Link to="/account/update" className="text-sm text-primary-blue font-medium ml-8 cursor-pointer">Edit</Link>
                                </span>
                                <div className="flex flex-col w-64 px-3 py-1.5 rounded-sm border bg-gray-100 cursor-not-allowed">
                                    <label className="text-xs text-gray-500">Email Address</label>
                                    <input type="email" value={user.email} disabled className="text-sm outline-none border-none text-gray-500" />
                                </div>
                            </div>

                            {/* Mobile */}
                            <div className="flex flex-col gap-5">
                                <span className="font-medium text-lg">
                                    Mobile Number
                                    <span className="text-sm text-primary-blue font-medium ml-8 cursor-pointer">Edit</span>
                                </span>
                                <div className="flex flex-col w-64 px-3 py-1.5 rounded-sm border bg-gray-100 cursor-not-allowed">
                                    <label className="text-xs text-gray-500">Mobile Number</label>
                                    <input type="tel" value={user.mobile || "+91-0000000000"} disabled className="text-sm outline-none border-none text-gray-500" />
                                </div>
                            </div>

                            <Link className="text-sm text-primary-blue font-medium" to="/">Deactivate Account</Link>

                        </div>
                    </div>
                </div>
            </main>
        </>
    );
};

export default Account;