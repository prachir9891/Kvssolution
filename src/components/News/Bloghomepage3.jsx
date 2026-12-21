import React from "react";
import blogImg4 from "../../assets/images/blog/home4_360x300.png";

function Bloghomepage3() {
  return (
    <article className="blog-details-wrapper">
      <div className="blog-details-image mb-4">
        <img
          src={blogImg4}
          alt="Technology Behind EMI-Based Device Control"
          style={{ width: "100%", borderRadius: "8px" }}
        />
      </div>

      <div className="blog-meta mb-3">
        <span style={{ marginRight: "20px", color: "#ff7a00" }}>
          <i className="fal fa-clock" /> July 14, 2022
        </span>
        <span style={{ color: "#ff7a00" }}>
          <i className="fal fa-comments" /> 6 Comments
        </span>
      </div>

      <h2 className="blog-title mb-4">
        The Technology Behind EMI-Based Device Control
      </h2>

      <p>
        EMI-based device control uses firmware-level security, cloud
        authentication, and payment verification systems.
      </p>

      <p>
        These technologies work together to ensure that device functionality
        is directly linked to payment compliance.
      </p>

      <blockquote className="blog-quote">
        “Secure device control is the backbone of digital EMI financing.”
      </blockquote>

      <p>
        This approach enables scalable financing models across multiple
        regions and retail formats.
      </p>
    </article>
  );
}

export default Bloghomepage3;
