import React from "react";
import blogImg5 from "../../assets/images/blog/bfinal1.png";

function Blog5() {
  return (
    <article className="blog-details-wrapper">
       <div className="blog-details-image mb-4">
             <img
               src={blogImg5}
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
        Best Practices for EMI Locking Keys in Retail
      </h2>

      <p>
        Following best practices ensures that EMI locking systems remain
        reliable, secure, and user-friendly.
      </p>

      <p>
        Retailers should focus on transparency, automation, and customer
        communication when deploying EMI locking.
      </p>

      <blockquote className="blog-quote">
        “Well-implemented EMI locking builds trust, not friction.”
      </blockquote>

      <p>
        Adopting these best practices leads to higher customer retention
        and reduced financial risk.
      </p>
    </article>
  );
}

export default Blog5;
