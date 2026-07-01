// import React from 'react';

// function Signup() {
//     return ( 
//         <h1>
//             Signup
//         </h1>
//      );
// }

// export default Signup;

import React, { useState } from "react";
import Navbar from "../Navbar";
import Footer from "../Footer";
import "./signup.css";

function Signup() {
  const [open, setOpen] = useState(null);

  const faqs = [
    "What is a Zerodha account?",
    "What documents are required to open a demat account?",
    "Is Zerodha account opening free?",
    "Are there any maintenance charges?",
  ];

  return (
    <>
      {/* <Navbar /> */}

      {/* HERO SECTION */}
      <section className="hero">
        <h1>Open a free demat and trading account online</h1>
        <p>
          Start investing brokerage free and join a community of investors.
        </p>

        <div className="signup-box">
          <h3>Signup now</h3>
          <input type="text" placeholder="Enter your mobile number" />
          <button>Get OTP</button>
        </div>
      </section>

      {/* INVESTMENT OPTIONS */}
      <section className="investment">
        <h2>Investment options with Zerodha demat account</h2>

        <div className="grid">
          <div className="card">
            <h4>Stocks</h4>
            <p>Invest in all exchange-listed securities.</p>
          </div>

          <div className="card">
            <h4>Mutual funds</h4>
            <p>Invest in commission-free direct mutual funds.</p>
          </div>

          <div className="card">
            <h4>IPO</h4>
            <p>Apply to latest IPOs instantly via UPI.</p>
          </div>

          <div className="card">
            <h4>Futures & options</h4>
            <p>Trade in F&O with simplified tools.</p>
          </div>
        </div>
      </section>

      {/* STEPS */}
      <section className="steps">
        <h2>Steps to open a demat account</h2>
        <p>01 Enter your details</p>
        <p>02 Complete e-sign & verification</p>
        <p>03 Start investing!</p>
      </section>

      {/* FAQ */}
      <section className="faq">
        <h2>FAQs</h2>

        {faqs.map((q, index) => (
          <div key={index} className="faq-item">
            <div
              className="faq-question"
              onClick={() => setOpen(open === index ? null : index)}
            >
              {q}
            </div>

            {open === index && (
              <p className="faq-answer">
                This is a demo answer for portfolio purposes.
              </p>
            )}
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="cta">
        <h2>Open a Zerodha account</h2>
        <button className="primary-btn">Signup for free</button>
      </section>

      {/* <Footer /> */}
    </>
  );
}

export default Signup;