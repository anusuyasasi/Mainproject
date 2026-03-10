import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { updateUser } from "../../actions/userAction"; // your Redux action
import "./Profile.css";

const Profile = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);

  const [activeTab, setActiveTab] = useState("personal");

  // Local state for editing
  const [editData, setEditData] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    email: user?.email || "",
    phone: user?.phone || "",
    gender: user?.gender || "",
    panNumber: user?.panNumber || "",
    upiId: user?.upiId || "",
    giftCardBalance: user?.giftCardBalance || 0,
  });

  const handleChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    dispatch(updateUser(editData)); // call your API/Redux update
    alert("Profile updated successfully!");
  };

  const handleLogout = () => {
    // Add your logout logic here
    console.log("User logged out");
  };

  return (
    <div className="profile-container">
      <h2>My Account</h2>
      <div className="profile-sidebar">
        <ul>
          <li
            className={activeTab === "personal" ? "active" : ""}
            onClick={() => setActiveTab("personal")}
          >
            Personal Information
          </li>
          <li
            className={activeTab === "addresses" ? "active" : ""}
            onClick={() => setActiveTab("addresses")}
          >
            Manage Addresses
          </li>
          <li
            className={activeTab === "pancard" ? "active" : ""}
            onClick={() => setActiveTab("pancard")}
          >
            PAN Card Information
          </li>
          <li
            className={activeTab === "payments" ? "active" : ""}
            onClick={() => setActiveTab("payments")}
          >
            Payments
          </li>
          <li
            className={activeTab === "wishlist" ? "active" : ""}
            onClick={() => setActiveTab("wishlist")}
          >
            My Wishlist
          </li>
          <li className="logout" onClick={handleLogout}>
            Logout
          </li>
        </ul>
      </div>

      <div className="profile-content">
        {activeTab === "personal" && (
          <div className="tab-content">
            <h3>Personal Information</h3>
            <label>First Name:</label>
            <input
              type="text"
              name="firstName"
              value={editData.firstName}
              onChange={handleChange}
            />
            <label>Last Name:</label>
            <input
              type="text"
              name="lastName"
              value={editData.lastName}
              onChange={handleChange}
            />
            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={editData.email}
              onChange={handleChange}
            />
            <label>Mobile:</label>
            <input
              type="text"
              name="phone"
              value={editData.phone}
              onChange={handleChange}
            />
            <label>Gender:</label>
            <select name="gender" value={editData.gender} onChange={handleChange}>
              <option value="">Select</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
            <button onClick={handleSave}>Save Changes</button>
          </div>
        )}

        {activeTab === "addresses" && (
          <div className="tab-content">
            <h3>Manage Addresses</h3>
            {user?.addresses?.length > 0 ? (
              user.addresses.map((addr, index) => (
                <div key={index} className="address-card">
                  <p>{addr.name}</p>
                  <p>{addr.street}, {addr.city}, {addr.state}</p>
                  <p>Pin: {addr.pincode}</p>
                  <p>Phone: {addr.phone}</p>
                </div>
              ))
            ) : (
              <p>No addresses saved.</p>
            )}
          </div>
        )}

        {activeTab === "pancard" && (
          <div className="tab-content">
            <h3>PAN Card Information</h3>
            <input
              type="text"
              name="panNumber"
              value={editData.panNumber}
              onChange={handleChange}
              placeholder="Enter PAN Number"
            />
            <button onClick={handleSave}>Save PAN</button>
          </div>
        )}

        {activeTab === "payments" && (
          <div className="tab-content">
            <h3>Payments</h3>
            <label>Gift Card Balance:</label>
            <input
              type="number"
              name="giftCardBalance"
              value={editData.giftCardBalance}
              onChange={handleChange}
            />
            <label>UPI ID:</label>
            <input
              type="text"
              name="upiId"
              value={editData.upiId}
              onChange={handleChange}
            />
            <button onClick={handleSave}>Save Payment Info</button>
          </div>
        )}

        {activeTab === "wishlist" && (
          <div className="tab-content">
            <h3>My Wishlist</h3>
            {user?.wishlist?.length > 0 ? (
              <ul>
                {user.wishlist.map((item, index) => (
                  <li key={index}>{item.name}</li>
                ))}
              </ul>
            ) : (
              <p>Your wishlist is empty.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;