import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ContactCSS from "../css/Contact.module.css";
import data from "../Data";

function Contact() {
  return (
    <div className={ContactCSS.container}>
      <Header />
      <div className={ContactCSS.content}>
      	<div className={ContactCSS.textWrapper}>
      	  <h1>say hello</h1>
      	</div>
        <div className={ContactCSS.textWrapper}>
          <p>if you have any questions, feel free to reach out to her directly at <i><strong>{data.Email}</strong></i></p>
        </div>
        <div className={ContactCSS.textWrapper}>
          <p>
          if you'd love a custom piece, head over to her commission page on Artistree at <i><strong><a href={data.DigitalCommission} target="_blank">{data.DigitalCommission}</a></strong></i>
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Contact;
