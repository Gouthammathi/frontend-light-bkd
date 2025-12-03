import React, { useState } from 'react';
import './SignUpPage.css';

const SignUpPage = () => {
  const [otpSent, setOtpSent] = useState(false);

  const handleSendOtp = () => {
    // Here you would typically call an API to send an OTP
    setOtpSent(true);
  };

  return (
    <div className="signup-container">
      <form className="signup-form">
        <h2>Sign Up</h2>
        <div className="form-group">
          <label htmlFor="firstName">First Name</label>
          <input type="text" id="firstName" />
        </div>
        <div className="form-group">
          <label htmlFor="lastName">Last Name</label>
          <input type="text" id="lastName" />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" />
        </div>
        {otpSent ? (
          <div className="form-group">
            <label htmlFor="otp">Enter OTP</label>
            <input type="text" id="otp" />
            <button type="submit">Verify OTP & Sign Up</button>
          </div>
        ) : (
          <button type="button" onClick={handleSendOtp}>Send OTP</button>
        )}
      </form>
    </div>
  );
};

export default SignUpPage;