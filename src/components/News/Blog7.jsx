import React from "react";
import blogImg7 from "../../assets/images/blog/bfinal1.png";

function Blog7() {
  return (
    <article className="blog-details-wrapper">
     <div className="blog-details-image mb-4">
           <img
             src={blogImg7}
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
        EMI Locking Keys: Ensuring Payment Security
      </h2>

      <p>
        Payment security is a major concern in EMI-based retail models,
        and locking keys address this challenge effectively.
      </p>

      <p>
        By linking payment compliance directly to device usability,
        businesses minimize revenue leakage.
      </p>

      <blockquote className="blog-quote">
        “Payment security and device control go hand in hand.”
      </blockquote>

      <p>
        EMI locking keys provide a dependable foundation for secure
        financing.
      </p>
    </article>
  );
}

export default Blog7;
