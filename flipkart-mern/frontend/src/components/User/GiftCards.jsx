import React from "react";

const GiftCards = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">My Gift Cards</h1>
      <p>You do not have any gift cards yet.</p>
      {/* Fetch gift cards from backend if you have an API */}
    </div>
  );
};

export default GiftCards;