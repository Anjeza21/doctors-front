import React from "react";
import "./home.css";
import { FaUserMd, FaCalendarAlt, FaCreditCard, FaClipboardList } from "react-icons/fa";
function Home() {
  return (
    <div className="home">

      
      <section className="pjesa1">
        <div className="pjesa1-content">
          <h1>Find the right doctor, book your appointment online</h1>
          <p>Expert doctors, advanced technology, and personalized healthcare</p>
          <button className="btn"onClick={() => window.open("http://localhost:3000/appointment", "_blank")}>Book Appointment</button>
        </div>
      </section>

      
      <section className="services">
        <h2>Our Services</h2>
        <div className="service-cards">
          <div className="card">
            <FaUserMd className="icon" />
            <h3>Find a Doctor</h3>
            <p>Search by specialty or name</p>
          </div>
          <div className="card">
            <FaCalendarAlt className="icon" />
            <h3>Book Appointment</h3>
            <p>Choose the time that works best for you.</p>
          </div>
          <div className="card">
            <FaCreditCard className="icon" />
            <h3>Online Payment</h3>
            <p>Secure and simple payment process.</p>
          </div>
          <div className="card">
            <FaClipboardList className="icon" />
            <h3>My Visits</h3>
            <p>Keep track of all your past visits.</p>
          </div>
        </div>
      </section>

     
      <section className="about">
        <div className="about-text">
          <h2>About Us</h2>
          <p>
           Our clinic offers personalized healthcare services, advanced diagnostics, and dedicated doctors committed to your wellbeing.
           From routine checkups to specialized treatments, we are here to take care of your health with professionalism and care.
          </p>
        </div>
        <div className="about-img">
          <img 
            src="/img1.jpg"
          />
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <h2>What Our Patients Say</h2>
        <div className="testimonial-cards">
          <div className="t-card">
            <img src="/img2.jpg" alt="foto2"/>
            <p>"Best hospital i have been. Highly recommended!"</p>
            <h4> Ana</h4>
          </div>
          <div className="t-card">
            <img src="/img3.jpg" alt="foto3"/>
            <p>"Booking my appointments online saves me so much time. Amazing service."</p>
            <h4> Anjeza</h4>
          </div>
        </div>
      </section>

      {/* Call To Action Section */}
      <section className="cta">
        <h2>Ready to book your first appointment?</h2>
        <button className="btn" onClick={() => window.open("http://localhost:3000/appointment", "_blank")}>Get Started</button>
      </section>
    </div>
  );
}

export default Home;