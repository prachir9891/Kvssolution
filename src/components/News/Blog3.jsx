import React from "react";
import blogImg3 from "../../assets/images/blog/bfinal1.png";

function Blog3() {
  return (
    <article className="blog-details-wrapper">
      <div className="blog-details-image mb-4">
            <img
              src={blogImg3}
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
        Implementing EMI Locking Mechanisms for Secure Payments
      </h2>

      <p>
        Implementing EMI locking mechanisms ensures that payment security
        is embedded directly into the device usage lifecycle.
      </p>

      <p>
        These systems allow finance providers and distributors to enforce
        EMI compliance automatically without manual intervention.
      </p>

      <blockquote className="blog-quote">
        “Secure EMI systems bridge the gap between financing and device
        control.”
      </blockquote>

      <p>
        As digital payments evolve, EMI locking remains a critical pillar
        of secure device financing.
      </p>
    </article>
  );
}

export default Blog3;
