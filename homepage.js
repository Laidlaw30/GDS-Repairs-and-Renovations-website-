import React from "react";
import styles from "./HomePage.css"; // ✅ adjust path if needed
import styles from "./universal.css"; // ✅ adjust path if needed

const HomePage = () => {
  return (
    <div>
      {/* Header Section */}
      <header>
        <h1>GDS Repairs and Renovations</h1>
        <h2 id="captionLine">
          <i>Each task with precision and care</i>
        </h2>
        <div id="bookingfunction">
          <a href="Booking.html" className="btn" style={{ textAlign: "center", colour: "silver", borderRadius: "12px", border: "2px solid black", padding: "10px", backgroundColor: "green", fontWeight: "bold", fontSize: "20px", textDecoration: "none" }}>
            Get a quote
            <br />
            <span style={{ textDecoration: "underline" }}>Click Here</span>
          </a>
        </div>
      </header>

      {/* Quote Section */}
      <blockquote>
        With over 20 years of experience in the building and mechanical trades,
        I bring a wealth of hands-on expertise and craftsmanship to every project
        I take on.
      </blockquote>

      {/* About Paragraph */}
      <p>
        In 2024, I decided it was time to take everything I’ve learned and loved
        over the years and put it into a business of my own. For more than two
        decades, I’ve worked with wood — from building scenery for theatres to
        designing and constructing a custom performing arts studio. Craftsmanship,
        creativity, and attention to detail have always been a huge part of my
        life, and I knew I wanted to keep that passion alive in a way that could
        help others too.
        <br />
        <var>
          "Gardening for <abbr>lyf</abbr>"
        </var>
      </p>

      {/* Services List */}
      <section id="serviceslist">
        <p>We provide quality services, contact us for:</p>
        <ul>
          <li>Outdoor Renovations and Repairs</li>
          <li>Landscaping and Modelling</li>
          <li>Indoor and Outdoor Repairs</li>
          <li>General Handyman Services</li>
        </ul>
      </section>

      {/* Testimonials Section */}
      <div id="testimonials">
        <p id="greenParagraph">
          We pride ourselves on local handyman services, trusted by hundreds —{" "}
          <span style={{ fontSize: "larger" }}>
            <b>check out some of our reviews</b>{" "}
            <a href="Testimonials.html">here</a>!
          </span>
        </p>
      </div>

      {/* Contact Links */}
      <div id="Bookingcontact">
        <p>
          <a href="http://www.bbc.com" target="_blank" rel="noreferrer">
            Click here to book a service.
          </a>
        </p>
      </div>

      <div id="EmailContact">
        <p>
          <a href="mailto:andylaidlaw30@gmail.com">Mail us</a>
        </p>
      </div>

      {/* Info Articles */}
      <article>
        <h2>Useful Information</h2>
        <p>
          Have a renovation job in mind, but unsure how to navigate the planning
          permission? Find a breakdown of that information here:
        </p>
      </article>

      <aside>
        <h2>Useful Information</h2>
        <p>Real vs artificial turf - what you should know</p>
      </aside>
    </div>
  );
};

export default HomePage;
