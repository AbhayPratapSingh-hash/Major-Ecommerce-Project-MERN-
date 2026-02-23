import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { CreditCard, MapPin, Truck, CheckCircle, Loader, ShieldCheck } from "lucide-react";
import axios from "axios";
import { clearCart } from "../redux/reducer/cartSlice";

const Checkout = () => {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const subtotal = cart.reduce(
    (acc, item) =>
      acc +
      (item.price - (item.price * item.discountPercentage) / 100) *
        item.quantity,
    0
  );
  const total = subtotal;

  const loadRazorpay = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const displayRazorpay = async () => {
    const res = await loadRazorpay();

    if (!res) {
      alert("Razorpay SDK failed to load. Are you online?");
      return;
    }

    setLoading(true);

    const user = JSON.parse(localStorage.getItem("user"));
    const token = localStorage.getItem("token");

    if (!user || !token) {
      alert("Please login to continue.");
      navigate("/login");
      return;
    }

    try {
      // 1. Create Order
      const { data: orderData } = await axios.post(
        "http://localhost:3000/api/payment/order",
        { amount: total },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // 2. Configure Options
      const options = {
        key: process.env.REACT_APP_RAZORPAY_KEY_ID, // Ensure this is set in your .env
        amount: orderData.amount,
        currency: orderData.currency,
        name: "Shop Ease",
        description: "Premium Collection Purchase",
        image: "https://via.placeholder.com/150", // Replace with your actual logo URL
        order_id: orderData.id,
        handler: async function (response) {
          const data = {
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_order_id: response.razorpay_order_id,
            razorpay_signature: response.razorpay_signature,
          };

          try {
            const result = await axios.post(
              "http://localhost:3000/api/payment/verify",
              data,
              { headers: { Authorization: `Bearer ${token}` } }
            );

            if (result.data.success) {
              dispatch(clearCart());
              setPaymentSuccess(true);
            }
          } catch (err) {
            console.error(err);
            alert("Payment verification failed");
          }
        },
        prefill: {
          name: user.username,
          email: user.email,
          contact: "", // Add contact if available in user object
        },
        theme: {
          color: "#121212",
        },
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
    } catch (err) {
      console.error("Error initiating payment:", err);
      alert("Something went wrong with the payment initiation.");
    } finally {
      setLoading(false);
    }
  };

  if (paymentSuccess) {
    return (
      <div className="min-h-screen bg-[#FDFDFD] flex items-center justify-center px-4">
        <div className="text-center space-y-6 max-w-lg w-full p-10 bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="mx-auto w-20 h-20 bg-green-50 rounded-full flex items-center justify-center">
            <CheckCircle className="h-10 w-10 text-green-600" />
          </div>
          <h1 className="text-4xl font-serif font-bold text-[#121212]">Thank You</h1>
          <p className="text-gray-500 font-sans">Your order has been placed successfully. We are preparing your premium collection.</p>
          <button onClick={() => navigate("/")} className="mt-8 px-8 py-3 bg-[#121212] text-white rounded-[6px] font-medium hover:bg-gray-800 transition-all">Continue Shopping</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-rose-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-serif italic font-bold text-gray-900 mb-8 text-center">
          Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Shipping & Payment Form */}
          <div className="space-y-6">
            {/* Shipping Address */}
            <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-white/20">
              <div className="flex items-center mb-4">
                <MapPin className="h-6 w-6 text-amber-600 mr-2" />
                <h2 className="text-xl font-semibold text-gray-900">
                  Shipping Address
                </h2>
              </div>
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="First Name"
                    className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white/50"
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white/50"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Address"
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white/50"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="City"
                    className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white/50"
                  />
                  <input
                    type="text"
                    placeholder="Postal Code"
                    className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white/50"
                  />
                </div>
              </form>
            </div>

            {/* Payment Info */}
            <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-white/20">
              <div className="flex items-center mb-4">
                <CreditCard className="h-6 w-6 text-amber-600 mr-2" />
                <h2 className="text-xl font-semibold text-gray-900">
                  Payment Details
                </h2>
              </div>
              <div className="bg-gray-50/50 rounded-xl p-6 border border-gray-100 flex flex-col items-center justify-center text-center space-y-3">
                <ShieldCheck className="h-10 w-10 text-gray-400" />
                <p className="text-gray-600 font-medium">Secure Payment via Razorpay</p>
                <p className="text-sm text-gray-400">
                  You will be redirected to a secure payment gateway to complete your purchase.
                </p>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-white/20 h-fit sticky top-24">
            <div className="flex items-center mb-6">
              <Truck className="h-6 w-6 text-amber-600 mr-2" />
              <h2 className="text-xl font-semibold text-gray-900">
                Order Summary
              </h2>
            </div>
            <div className="space-y-4 mb-6 max-h-96 overflow-y-auto pr-2">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center space-x-4">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="text-sm font-medium text-gray-900 line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                  </div>
                  <p className="text-sm font-semibold text-gray-900">
                    $
                    {(
                      (item.price -
                        (item.price * item.discountPercentage) / 100) *
                      item.quantity
                    ).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-200 pt-4 space-y-2">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className="text-green-600">Free</span>
              </div>
              <div className="flex justify-between text-xl font-bold text-gray-900 pt-2">
                <span>Total</span>
                <span className="text-amber-600">${total.toFixed(2)}</span>
              </div>
            </div>
            <button
              onClick={displayRazorpay}
              disabled={loading}
              className="w-full mt-8 bg-[#121212] text-white py-4 rounded-[6px] font-medium text-lg hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center space-x-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <Loader className="h-5 w-5 animate-spin text-[#E0C097]" />
              ) : (
                <>
                  <CheckCircle className="h-5 w-5" />
                  <span>Place Order</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;