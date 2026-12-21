import React from "react";
import { Link } from "react-router-dom";
import { AuroraShaderBackground, Section3DCanvas } from "./LazyScenes.jsx";
import KineticText from "./KineticText.jsx";

export function PageBanner3D({
  title,
  breadcrumb = [],
  theme = "navy",
  variant = "shield",
  children,
  className = "",
}) {
  return (
    <div className={`appie-page-title-area kvs-page-banner-3d ${className}`}>
      <AuroraShaderBackground theme={theme} className="kvs-banner-shader" />
      <div className="kvs-banner-depth-grid" aria-hidden="true" />
      <div className="kvs-banner-sculpture-wrap" aria-hidden="true">
        <Section3DCanvas variant={variant} theme={theme} />
      </div>
      <div className="container kvs-banner-container">
        <div className="row">
          <div className="col-lg-12">
            <div className="appie-page-title-item kvs-banner-content">
              {children}
              {title && (
                <h2 className="title">
                  <KineticText immediate>{title}</KineticText>
                </h2>
              )}
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb">
                  {breadcrumb.map((value, index) => {
                    const isLast = index === breadcrumb.length - 1;
                    return (
                      <li
                        key={value.title}
                        className={`breadcrumb-item ${isLast ? "active" : ""}`}
                        aria-current={isLast ? "page" : undefined}
                      >
                        {isLast ? value.title : <Link to={value.link}>{value.title}</Link>}
                      </li>
                    );
                  })}
                </ol>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PageBanner3D;
