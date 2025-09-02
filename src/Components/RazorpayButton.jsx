import React from "react";

const RazorpayButton = () => {
  const handlePayment = async () => {
    // ✅ 1. Create order on backend
    const res = await fetch("http://localhost:5000/create-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: 500 }) // Amount in ₹
    });
    const order = await res.json();

    // ✅ 2. Initialize Razorpay
    const options = {
      key: "YOUR_KEY_ID", // from dashboard
      amount: order.amount,
      currency: order.currency,
      name: "My Store",
      description: "Test Transaction",
      order_id: order.id,
      handler: function (response) {
        alert("Payment successful! Payment ID: " + response.razorpay_payment_id);
      },
      prefill: {
        name: "Anupam",
        email: "test@example.com",
        contact: "9999999999"
      },
      theme: { color: "#3399cc" }
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <button onClick={handlePayment} className="px-4 py-2 bg-blue-500 text-white rounded">
      Pay with Razorpay
    </button>
  );
};

export default RazorpayButton;
