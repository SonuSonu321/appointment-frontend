import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <p>🏥 Book Your Appointment &nbsp;·&nbsp; © {new Date().getFullYear()} All rights reserved</p>
      <p className="footer-sub">Making healthcare accessible, one appointment at a time.</p>
    </footer>
  );
}

export default Footer;
