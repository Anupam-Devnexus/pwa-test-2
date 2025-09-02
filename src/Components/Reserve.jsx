import React, { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCalendarAlt,
  FaChair,
  FaClock,
  FaUsers,
  FaUser,
  FaPhone,
  FaEnvelope,
  FaClipboardList,
  FaCheckCircle,
  FaArrowLeft,
  FaArrowRight,
  FaLock,
} from "react-icons/fa";

const inputStyle =
  "w-full border border-gray-200 p-3 rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition";

const Reserve = () => {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    date: "",
    table: "",
    time: "",
    people: "",
    customPeople: "",
    name: "",
    phone: "",
    email: "",
    desc: "",
    terms: false,
    otp: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  const validateStep = () => {
    if (step === 1 && !form.date) return toast.error("📅 Please select a date.");
    if (step === 2 && !form.table) return toast.error("🪑 Please select a table.");
    if (
      step === 3 &&
      (!form.time || (!form.people && !form.customPeople))
    )
      return toast.error("⏰ Select time and number of people.");
    if (
      step === 4 &&
      (!form.name || !form.phone || !form.email || !form.terms)
    )
      return toast.error("⚠️ Fill all details and agree to terms.");
    nextStep();
  };

  const handleSubmit = () => {
    if (!form.otp) return toast.error("🔐 Enter OTP to confirm booking.");
    toast.success("✅ Booking confirmed!");
    console.log("Final Data:", form);
  };

  const stepVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -50 },
  };

  const steps = [
    { id: 1, label: "Date", icon: <FaCalendarAlt /> },
    { id: 2, label: "Table", icon: <FaChair /> },
    { id: 3, label: "Time", icon: <FaClock /> },
    { id: 4, label: "Details", icon: <FaUser /> },
    { id: 5, label: "Summary", icon: <FaUsers /> },
    { id: 6, label: "OTP", icon: <FaLock /> },
  ];

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-100 to-indigo-200 p-4">
      <Toaster position="top-right" />
      <div className="max-w-7xl w-full bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl flex flex-col md:flex-row overflow-hidden">
        {/* Left Side - Image */}
        <div className="hidden md:flex md:w-1/2  items-center justify-center p-8">
          <img
            src="/pwa-192x192.png"
            alt="Chef"
            className="rounded-2xl object-cover w-3/4"
          />
        </div>

        {/* Right Side - Form */}
        <div className="w-full md:w-1/2 p-8 lg:p-12">
          {/* Header */}
          <h2 className="text-3xl font-bold text-gray-800 flex items-center gap-2 mb-2">
            <FaClipboardList className="text-indigo-500" /> Reserve a Table
          </h2>
          <p className="text-gray-500 mb-6">
            Or Call us at{" "}
            <span className="font-semibold text-gray-800">0344 32423453</span>
          </p>

          {/* Stepper */}
          <div className="flex justify-between mb-8">
            {steps.map((s) => (
              <div
                key={s.id}
                className={`flex flex-col items-center text-sm ${
                  step >= s.id ? "text-indigo-600" : "text-gray-400"
                }`}
              >
                <div
                  className={`w-10 h-10 flex items-center justify-center rounded-full border-2 mb-1 transition ${
                    step >= s.id
                      ? "bg-indigo-500 border-indigo-500 text-white"
                      : "border-gray-300 bg-white"
                  }`}
                >
                  {s.icon}
                </div>
                {s.label}
              </div>
            ))}
          </div>

          {/* Step Content */}
          <div className="relative min-h-[280px]">
            <AnimatePresence mode="wait">
              {/* Step 1 */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  variants={stepVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  transition={{ duration: 0.4 }}
                  className="space-y-4"
                >
                  <h3 className="text-lg font-semibold">📅 Choose your date</h3>
                  <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    className={inputStyle}
                  />
                </motion.div>
              )}

              {/* Step 2 */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  variants={stepVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  transition={{ duration: 0.4 }}
                  className="space-y-4"
                >
                  <h3 className="text-lg font-semibold">🪑 Select your table</h3>
                  <select
                    name="table"
                    value={form.table}
                    onChange={handleChange}
                    className={inputStyle}
                  >
                    <option value="">-- Select Table --</option>
                    <option value="Table 1">Table 1</option>
                    <option value="Table 2">Table 2</option>
                    <option value="Table 3">Table 3</option>
                    <option value="VIP Lounge">VIP Lounge</option>
                  </select>
                </motion.div>
              )}

              {/* Step 3 */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  variants={stepVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  transition={{ duration: 0.4 }}
                  className="space-y-4"
                >
                  <h3 className="text-lg font-semibold">⏰ Time & People</h3>
                  <input
                    type="time"
                    name="time"
                    value={form.time}
                    onChange={handleChange}
                    className={inputStyle}
                  />
                  <div className="flex gap-2 flex-wrap mt-2">
                    {[1, 2, 3, 4].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() =>
                          setForm({ ...form, people: num, customPeople: "" })
                        }
                        className={`px-4 py-2 rounded-xl transition ${
                          form.people === num
                            ? "bg-indigo-500 text-white"
                            : "bg-gray-200 hover:bg-gray-300"
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() =>
                        setForm({
                          ...form,
                          people: "",
                          customPeople: form.customPeople,
                        })
                      }
                      className="px-4 py-2 rounded-xl bg-gray-200 hover:bg-gray-300"
                    >
                      More
                    </button>
                  </div>
                  {![1, 2, 3, 4].includes(form.people) && (
                    <input
                      type="number"
                      min="5"
                      name="customPeople"
                      placeholder="Enter number of people"
                      value={form.customPeople}
                      onChange={handleChange}
                      className={inputStyle}
                    />
                  )}
                </motion.div>
              )}

              {/* Step 4 */}
              {step === 4 && (
                <motion.div
                  key="step4"
                  variants={stepVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  transition={{ duration: 0.4 }}
                  className="space-y-4"
                >
                  <h3 className="text-lg font-semibold">👤 Your Details</h3>
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={form.name}
                    onChange={handleChange}
                    className={inputStyle}
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={form.phone}
                    onChange={handleChange}
                    className={inputStyle}
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    className={inputStyle}
                  />
                  <textarea
                    name="desc"
                    placeholder="Special Request (Optional)"
                    value={form.desc}
                    onChange={handleChange}
                    className={inputStyle}
                  />
                  <label className="flex items-center gap-2 text-gray-600">
                    <input
                      type="checkbox"
                      name="terms"
                      checked={form.terms}
                      onChange={handleChange}
                    />
                    I agree to the Terms & Conditions
                  </label>
                </motion.div>
              )}

              {/* Step 5 - Summary */}
              {step === 5 && (
                <motion.div
                  key="step5"
                  variants={stepVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  transition={{ duration: 0.4 }}
                  className="space-y-4 p-4 bg-gray-50 rounded-xl shadow"
                >
                  <h3 className="text-lg font-semibold">📋 Booking Summary</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>
                      <strong>Date:</strong> {form.date}
                    </li>
                    <li>
                      <strong>Table:</strong> {form.table}
                    </li>
                    <li>
                      <strong>Time:</strong> {form.time}
                    </li>
                    <li>
                      <strong>People:</strong>{" "}
                      {form.people || form.customPeople}
                    </li>
                    <li>
                      <strong>Name:</strong> {form.name}
                    </li>
                    <li>
                      <strong>Phone:</strong> {form.phone}
                    </li>
                    <li>
                      <strong>Email:</strong> {form.email}
                    </li>
                    {form.desc && (
                      <li>
                        <strong>Notes:</strong> {form.desc}
                      </li>
                    )}
                  </ul>
                  <p className="text-gray-500 mt-2">
                    Please review your details before proceeding to OTP verification.
                  </p>
                </motion.div>
              )}

              {/* Step 6 - OTP */}
              {step === 6 && (
                <motion.div
                  key="step6"
                  variants={stepVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  transition={{ duration: 0.4 }}
                  className="space-y-4"
                >
                  <h3 className="text-lg font-semibold">🔐 OTP Verification</h3>
                  <input
                    type="text"
                    name="otp"
                    placeholder="Enter OTP"
                    value={form.otp}
                    onChange={handleChange}
                    className={inputStyle}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8">
            {step > 1 && (
              <button
                onClick={prevStep}
                className="px-6 py-2 bg-gray-200 hover:bg-gray-300 rounded-xl flex items-center gap-2 transition"
              >
                <FaArrowLeft /> Back
              </button>
            )}
            {step < 6 && (
              <button
                onClick={validateStep}
                className="px-6 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl flex items-center gap-2 transition ml-auto"
              >
                Next <FaArrowRight />
              </button>
            )}
            {step === 6 && (
              <button
                onClick={handleSubmit}
                className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white rounded-xl flex items-center gap-2 transition ml-auto"
              >
                <FaCheckCircle /> Confirm Booking
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reserve;
