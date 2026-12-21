import React from "react";
import blogImg5 from "../../assets/images/blog/bfinal1.png";

function Blog4homepage() {
  return (
    <article className="blog-details-wrapper">
      <div className="blog-details-image mb-4">
        <img
          src={blogImg5}
          alt="Common Myths About EMI Locking Systems"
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
        Common Myths About EMI Locking Systems
      </h2>

      <p>
        Many believe EMI locking systems compromise user privacy or device
        performance, which is not true.
      </p>

      <p>
        Modern EMI locks operate securely without accessing personal data
        or interrupting normal device usage.
      </p>

      <blockquote className="blog-quote">
        “EMI locking is about security, not surveillance.”
      </blockquote>

      <p>
        Clearing these misconceptions helps businesses adopt EMI locking
        solutions with confidence.
      </p>
    </article>
  );
}

export default Blog4homepage;
