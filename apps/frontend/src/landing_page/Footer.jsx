import React from "react";

function Footer() {
  return (
    <footer style={{ backgroundColor: "var(--bg-surface)", borderTop: "1px solid var(--border-color)", padding: "var(--space-16) 0 var(--space-8) 0" }}>
      <div className="container-custom">
        <div className="row mb-5">
          <div className="col-12 col-md-3 mb-4 mb-md-0">
            <h3 style={{ fontWeight: 600, color: 'var(--color-primary)', fontSize: '1.5rem', letterSpacing: '-0.5px', marginBottom: 'var(--space-4)' }}>
              TradeSphere
            </h3>
            <p className="text-muted" style={{ fontSize: "0.875rem" }}>
              © 2010 - 2026, TradeSphere Broking Ltd.
              <br />
              All rights reserved.
            </p>
          </div>
          <div className="col-6 col-md-3 mb-4">
            <h5 className="mb-3" style={{ fontSize: '1.125rem' }}>Account</h5>
            <div className="d-flex flex-column gap-2">
              <a href="#" className="text-muted text-decoration-none">Open simulated account</a>
              <a href="#" className="text-muted text-decoration-none">Student account</a>
              <a href="#" className="text-muted text-decoration-none">International account</a>
              <a href="#" className="text-muted text-decoration-none">Commodity simulation</a>
              <a href="#" className="text-muted text-decoration-none">Virtual Funds</a>
              <a href="#" className="text-muted text-decoration-none">Fund transfer</a>
              <a href="#" className="text-muted text-decoration-none">MTF</a>
              <a href="#" className="text-muted text-decoration-none">Referral program</a>
            </div>
          </div>

          <div className="col-6 col-md-3 mb-4">
            <h5 className="mb-3" style={{ fontSize: '1.125rem' }}>Support</h5>
            <div className="d-flex flex-column gap-2">
              <a href="#" className="text-muted text-decoration-none">Contact us</a>
              <a href="#" className="text-muted text-decoration-none">Support portal</a>
              <a href="#" className="text-muted text-decoration-none">How to file a complaint?</a>
              <a href="#" className="text-muted text-decoration-none">Status of your complaints</a>
              <a href="#" className="text-muted text-decoration-none">Bulletin</a>
              <a href="#" className="text-muted text-decoration-none">Circular</a>
              <a href="#" className="text-muted text-decoration-none">TradeSphere Blog</a>
              <a href="#" className="text-muted text-decoration-none">Downloads</a>
            </div>
          </div>

          <div className="col-6 col-md-3 mb-4">
            <h5 className="mb-3" style={{ fontSize: '1.125rem' }}>Company</h5>
            <div className="d-flex flex-column gap-2">
              <a href="#" className="text-muted text-decoration-none">About</a>
              <a href="#" className="text-muted text-decoration-none">Philosophy</a>
              <a href="#" className="text-muted text-decoration-none">Press & media</a>
              <a href="#" className="text-muted text-decoration-none">Careers</a>
              <a href="#" className="text-muted text-decoration-none">TradeSphere Cares (CSR)</a>
              <a href="#" className="text-muted text-decoration-none">Tech Blog</a>
            </div>
          </div>
        </div>

        <div className="text-muted mt-5 pt-4 border-top" style={{ fontSize: "0.75rem" }}>
          <p>
            TradeSphere Broking Ltd.: Virtual Simulation Platform - License
            no.: TS-SIM-2026-X CDSL/NSDL: Mock Depository services through TradeSphere
            Broking Ltd. Mock Registration no.: IN-DP-SIM-2026 Registered
            Address: TradeSphere Simulation Labs, Bengaluru -
            560078, Karnataka, India. For any complaints pertaining to
            securities broking please write to complaints@tradesphere.com.
          </p>
          <p>
            Investments in securities market are subject to market risks; read
            all the related documents carefully before investing.
          </p>
          <p>
            "Prevent unauthorised transactions in your account. Update your
            mobile numbers/email IDs with your stock brokers. Receive
            information of your transactions directly from Exchange on your
            mobile/email at the end of the day. Issued in the interest of
            investors."
          </p>
        </div>

        <ul className="list-inline text-center mt-5 mb-0" style={{ fontSize: "0.875rem" }}>
          <li className="list-inline-item mx-3">
            <a href="#" className="text-muted text-decoration-none">NSE</a>
          </li>
          <li className="list-inline-item mx-3">
            <a href="#" className="text-muted text-decoration-none">BSE</a>
          </li>
          <li className="list-inline-item mx-3">
            <a href="#" className="text-muted text-decoration-none">MCX</a>
          </li>
          <li className="list-inline-item mx-3">
            <a href="#" className="text-muted text-decoration-none">Terms &amp; conditions</a>
          </li>
          <li className="list-inline-item mx-3">
            <a href="#" className="text-muted text-decoration-none">Privacy policy</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
