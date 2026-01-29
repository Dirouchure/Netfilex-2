import React from "react";
import "./Banner.css";
import dee from "../assets/images/dee.avif";

function Banner() {
  return (
    <header
      className="banner"
      style={{
        backgroundImage: `url(${dee})`, // use imported image
      }}
    >
      <div className="banner-contents">
        <h1 className="banner-title">Featured Movie</h1>
        <p className="banner-description">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
          dignissim quam eu quam volutpat, ac scelerisque sapien elementum.
        </p>
        <div className="banner-buttons">
          <button className="banner-btn play">Play</button>
          <button className="banner-btn mylist">My List</button>
        </div>
      </div>

      <div className="banner-fade"></div>
    </header>
  );
}

export default Banner;
