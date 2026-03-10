import React from "react";
import "./SuperCoin.css";

const superCoinData = [
  { title: "SC-DT-Whataresupercoin-Flex", type: "Flex" },
  { title: "DT-Coupon", type: "Coupon" },
  { title: "DT-Program-Partner", type: "Program-Partner" },
  { title: "DT-3P-Partner", type: "3P-Partner" },
];

const offers = [
  { category: "Stay Entertained!", description: "Offers on movies, music & more" },
  { category: "For the explorer in you!", description: "Travel Offers" },
  { category: "Extra treats for you!", description: "Shopping & lifestyle offers" },
];

const SuperCoin = () => {
  return (
    <div className="supercoin-container">
      <h1>SuperCoin Balance</h1>
      <div className="balance">0</div>

      <div className="supercoin-cards">
        {superCoinData.map((coin, index) => (
          <div key={index} className="coin-card">
            <h3>{coin.title}</h3>
            <p>{coin.type}</p>
            <p className="not-enough">NOT ENOUGH COINS</p>
          </div>
        ))}
      </div>

      <div className="offers-section">
        {offers.map((offer, index) => (
          <div key={index} className="offer-card">
            <h2>{offer.category}</h2>
            <p>{offer.description}</p>
            <p className="not-enough">NOT ENOUGH COINS</p>
          </div>
        ))}
      </div>

      <div className="info-section">
        <h2>Flipkart SuperCoin: Shop, Earn, and Redeem Rewards</h2>
        <p>
          Get your hands on exciting deals and rewards with the Flipkart SuperCoin program.
          Designed to reward customers for every purchase, this program lets you earn
          supercoins and also use them while shopping.
        </p>

        <h3>How to Earn Flipkart SuperCoins</h3>
        <p>
          Earn SuperCoins on every purchase. Flipkart Plus members can earn up to 25 coins
          per purchase. Other methods include rating products, challenges, and coinback offers.
        </p>

        <h3>How to Use Flipkart SuperCoins</h3>
        <ul>
          <li>Flipkart Platform: Extra discounts on products.</li>
          <li>SuperCoin Zone: Buy gift cards & access partner services.</li>
          <li>Subscriptions: OTT & music services.</li>
          <li>Partner Discounts: Get offers on partner brands.</li>
        </ul>

        <h3>Benefits of Flipkart SuperCoin Program</h3>
        <ul>
          <li>Additional Savings</li>
          <li>Exclusive Rewards</li>
          <li>Flexibility</li>
          <li>Earnings for Plus Members</li>
        </ul>

        <h3>Flipkart Plus Membership and SuperCoins</h3>
        <p>
          Silver Members earn 1%, Gold Members earn 2% (up to 25 SuperCoins). Coins credited
          automatically after each successful order.
        </p>

        <h3>SuperCoin Offers and Deals</h3>
        <p>
          Redeem SuperCoins for discounts across Flipkart and partner brands, especially during
          sales events.
        </p>

        <h3>How to Track Your SuperCoins</h3>
        <ol>
          <li>Log into your Flipkart account</li>
          <li>Select "SuperCoin Zone" from your account menu</li>
          <li>Track usage in one place</li>
        </ol>

        <h3>FAQs</h3>
        <p><b>Q:</b> How many SuperCoins do I earn per purchase?</p>
        <p><b>A:</b> Silver: 1%, Gold: 2%, up to 25 per transaction.</p>

        <p><b>Q:</b> Do SuperCoins expire?</p>
        <p><b>A:</b> Yes, after 3 months.</p>

        <p><b>Q:</b> Can I transfer SuperCoins?</p>
        <p><b>A:</b> No.</p>
      </div>
    </div>
  );
};

export default SuperCoin;