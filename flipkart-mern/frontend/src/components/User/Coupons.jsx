import React from "react";

const Coupons = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">My Coupons</h1>
      <p>You currently have no coupons available.</p>
      {/* You can fetch and display coupons from backend here */}
    </div>
  );
};

export default Coupons;