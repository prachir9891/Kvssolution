import React from "react";
import blogImg2 from "../../assets/images/blog/Home_360x300.png";

function Bloghomepage1() {
  return (
    <article className="blog-details-wrapper">
      {/* Blog Image */}
      <div className="blog-details-image mb-4">
        <img
          src={blogImg2}
          alt="How EMI Locking Protects Financed Devices"
          style={{ width: "100%", borderRadius: "8px" }}
        />
      </div>

      {/* Meta */}
      <div className="blog-meta mb-3">
        <span style={{ marginRight: "20px", color: "#ff7a00" }}>
          <i className="fal fa-clock" /> July 14, 2022
        </span>
        <span style={{ color: "#ff7a00" }}>
          <i className="fal fa-comments" /> 6 Comments
        </span>
      </div>

      {/* Title */}
      <h2 className="blog-title mb-4">
        How EMI Locking Protects Financed Devices
      </h2>

      {/* Content */}
      <p>
        EMI locking technology ensures that financed devices remain secure
        until the full payment cycle is completed. It prevents unauthorized
        usage when EMI obligations are not met.
      </p>

      <p>
        This protection mechanism benefits lenders, distributors, and retailers
        by reducing financial risk and discouraging payment defaults.
      </p>

      <blockquote className="blog-quote">
        “Device protection through EMI locking builds trust in digital financing.”
      </blockquote>

      <p>
        With smart locking systems, financed devices remain functional only
        when payments are up to date, creating a safer financing ecosystem.
      </p>
    </article>
  );
}

export default Bloghomepage1;
