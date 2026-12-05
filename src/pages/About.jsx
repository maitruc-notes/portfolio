import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import AboutCSS from "../css/About.module.css";
import data from "../Data";

const profileModules = import.meta.glob(
  "../assets/profile/*.{webp,png,jpg,jpeg,gif}",
  {
    eager: true,
    import: "default",
  },
);

const images = Object.values(profileModules);

const profileImage = images.length > 0 ? images[0] : null;

function About() {
  return (
    <div className={AboutCSS.container}>
      <Header />
      <div className={AboutCSS.content}>
        <div className={AboutCSS.imageWrapper}>
          {profileImage && (
            <img
              src={profileImage}
              alt="Artist's Profile"
              className={AboutCSS.image}
            />
          )}
        </div>
        <div className={AboutCSS.textWrapper}>
          <h1>bio</h1>
          <p>{data.Bio}</p>
          <h1>statement</h1>
          <p>{data.Statement}</p>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default About;
