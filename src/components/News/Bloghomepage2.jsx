import React from "react";
import blogImg3 from "../../assets/images/blog/home2_360x300.png";

function Bloghomepage2() {
  return (
    <article className="blog-details-wrapper">
      <div className="blog-details-image mb-4">
        <img
          src={blogImg3}
          alt="Inside Safe EMI Locker"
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
        Inside Safe EMI Locker: Smart Device Locking Explained
      </h2>

      <p>
        Safe EMI Locker is designed to intelligently control device access
        during the financing period using secure digital locking mechanisms.
      </p>

      <p>
        These systems integrate seamlessly with payment platforms to unlock
        devices automatically after successful EMI payments.
      </p>

      <blockquote className="blog-quote">
        “Automation in EMI locking removes friction for both users and lenders.”
      </blockquote>

      <p>
        The result is a transparent, efficient, and scalable solution for
        modern device financing.
      </p>
    </article>
  );
}

export default Bloghomepage2;
