import React from "react";

const NavBar = () => {
  return (
    <ul className="NavBar">
      <li className="logo">
        <a href="/"><img src="Logo.jpg" alt="Logo" /></a>
      </li>
      <li><a href="/">Home</a></li>

      <li className="dropdown">
        <a href="/about" className="dropbtn">About ▾</a>
        <ul className="dropdown-content">
          <li><a href="/who">Who We Are</a></li>
          <li><a href="/what">What We Do</a></li>
          <li><a href="/why">Why Us</a></li>
          <li><a href="/testimonials">Testimonials</a></li>
        </ul>
      </li>

      <li className="dropdown">
        <a href="/services" className="dropbtn">Services ▾</a>
        <ul className="dropdown-content">
          <li><a href="/property-maintenance">Property Maintenance</a></li>
          <li><a href="/fencing">Fencing</a></li>
          <li><a href="/gardening">Gardening</a></li>
          <li><a href="/shed-cabin">Bespoke Shed/Cabin Builds</a></li>
          <li><a href="/woodworking">Custom Woodworking</a></li>
        </ul>
      </li>

      <li><a href="/contact">Contact</a></li>
    </ul>
  );
};

export default NavBar; // We say export because this component is being used in other files
