import React from "react";
import blogImg6 from "../../assets/images/blog/bfinal1.png";

function Blog6() {
  return (
    <article className="blog-details-wrapper">
      <div className="blog-details-image mb-4">
            <img
              src={blogImg6}
              alt="Securing EMI Transactions"
         className="blog-cover-img"
            />
          </div>
     

      <div className="blog-meta mb-3">
        <span style={{ marginRight: "20px", color: "#ff7a00" }}>
          <i className="fal fa-clock" /> April 22, 2020
        </span>
        <span style={{ color: "#ff7a00" }}>
          <i className="fal fa-comments" /> 6 Comments
        </span>
      </div>

      <h2 className="blog-title mb-4">
        Advanced EMI Locking Features for Distributors
      </h2>

      <p>
        Advanced EMI locking features provide distributors with enhanced
        monitoring and enforcement capabilities.
      </p>

      <p>
        These features include remote locking, analytics, and automated
        compliance enforcement.
      </p>

      <blockquote className="blog-quote">
        “Advanced controls empower distributors to scale securely.”
      </blockquote>

      <p>
        Such innovations are essential for large-scale device financing
        operations.
      </p>
    </article>
  );
}

export default Blog6;
