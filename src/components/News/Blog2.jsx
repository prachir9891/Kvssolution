import React from "react";
import blogImg2 from "../../assets/images/blog/bfinal1.png";

function Blog2() {
  return (
    <article className="blog-details-wrapper">
       <div className="blog-details-image mb-4">
       <img
         src={blogImg2}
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
        How Retailers Can Benefit from EMI Locking Keys
      </h2>

      <p>
        EMI locking keys provide retailers with a powerful mechanism to
        reduce payment risks while offering flexible financing options
        to customers.
      </p>

      <p>
        With EMI locking in place, retailers can ensure that devices
        remain usable only when payments are compliant, improving trust
        and reducing defaults.
      </p>

      <blockquote className="blog-quote">
        “Retailers gain security, control, and confidence with EMI locking
        technologies.”
      </blockquote>

      <p>
        This approach allows retailers to scale EMI-based sales while
        maintaining operational and financial stability.
      </p>
    </article>
  );
}

export default Blog2;
