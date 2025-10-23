import React from "react";
import "./footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
      <div class="footer-section">
  <h3>Quick Links</h3>
  <ul class="footer-links">
    <li><a href="http://localhost:3000">About Us</a></li>
    <li><a href="http://localhost:3000/doctors">Find a Doctor</a></li>
    <li><a href="http://localhost:3000/appointment">Book Appointment</a></li>
   
  </ul>
</div>

        <div className="footer-section">
          <h4>Contact</h4>
          <p> Tirana, Albania</p>
          <p> +355 68 123 4567</p>
          <p> support@doctorapp.com</p>
        </div>

        <div className="footer-section">
          <h4>Follow Us</h4>
          <p>
            <a href="#">Facebook</a> | <a href="#">Instagram</a> | <a href="#">LinkedIn</a>
          </p>
        </div>
      </div>

      
      <div className="footer-bottom">
        <iframe
          title="Physio Aid Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2995.9919370834995!2d19.81888921572061!3d41.32754597926951!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x135031043a4f0a3d%3A0x2b02f7db7f48a1ec!2sPhysio%20Aid!5e0!3m2!1sen!2s!4v1692792196263!5m2!1sen!2s"
          width="100%"
          height="250"
          style={{ border: "0" }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>

        <p>© 2025 Doctor Appointment Project.   Anjeza Rrokaj</p>
      </div>
    </footer>
  );
};

export default Footer;