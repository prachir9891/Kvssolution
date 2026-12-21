import React from "react";
import { Award } from "lucide-react";
import image1 from "../../assets/images/team/Image1.jpeg";
import image2 from "../../assets/images/team/Screenshot 2026-01-10 152407.png";
import image3 from "../../assets/images/team/Image3.jpeg";  
import image4 from "../../assets/images/team/Image4.jpeg";
import image5 from "../../assets/images/team/Image5.jpeg";
import image6 from "../../assets/images/team/Image6.jpeg";
import image7 from "../../assets/images/team/Image7.jpeg";
import image8 from "../../assets/images/team/Image8.jpeg";
// src/index.js
import './OurTeam.css';
import { KineticText, Reveal3D, SpotlightCard3D } from "../Motion3D/index.js";

const OurTeam = () => {
 const staffMembers = [
  {
    id: 1,
    name: "Gururaj Kuppa",
    designation: "Chief Executive Officer (CEO)",
    qualification: "",
    description:
      "Our Chief Executive Officer provides strategic leadership and drives the company’s vision, growth, and long-term success.",
        photo: image1,

  },
  {
    id: 2,
    name: "Prasanna Kumar KG ",
    designation: "Chief Operating Officer (COO)",
    qualification: "",
    description:
      "Oversees day-to-day operations to ensure efficiency, compliance, and seamless execution of business strategies. Drives operational excellence while aligning processes with the company’s long-term goals and growth plans",
    photo:
      image5,
  },
  {
    id: 3,
    name: "Gayathri K",
    designation: "HR Head and Accounts Manager",
    qualification: "",
    description:
      "Our HR Head manages talent, employee engagement, and ensures a positive and compliant workplace culture.And handles client relationships, ensures smooth account operations.",
    photo:
      image2,
  },
  {
    id: 4,
    name: " Anudeep Kuppa",
    designation: "Social Media Manager",
    qualification: "",
    description:
      "Our Social Media Manager builds brand visibility and ensures consistent digital communication across platforms. Strategically plans, creates, and manages content to strengthen audience engagement, enhance brand presence.",
     photo:
      image3,
  },
  {
    id: 5,
    name: "Kavya",
    designation: "Senior Retail Relationship officer",
    qualification: "",
    description:
      "Builds and nurtures strong relationships with retail partners to drive sales growth and long-term collaboration.Ensures exceptional support, resolves issues proactively, and maximizes retailer satisfaction and performance.",
    photo:
      image4,
  },
  {
    id: 6,
    name: "Jyothi",
    designation: "Retail Relationship Executive",
    qualification: "",
    description:
      "Our Retailer Relationship Executive Manages and strengthens relationships with retailers to support sales growth and smooth business operations. Acts as the key point of contact to resolve issues, ensure satisfaction, and maintain long-Retailer relationships.",
    photo:
      image6,
  },
  {
    id: 7,
    name: "Vijayalaxmi Kuchanur",
    designation: "Retail Relationship Executive",
    qualification: "",
    description:
      "Our Retailer Relationship Executive Manages and strengthens relationships with retailers to support sales growth and smooth business operations. Acts as the key point of contact to resolve issues, ensure satisfaction, and maintain long-Retailer relationships.",
    photo:
      image7,
  },
  {
    id: 8,
    name: "Subitha",
    designation: "Retail Relationship Executive",
    qualification: "",
    description:
      "Our Retailer Relationship Executive Manages and strengthens relationships with retailers to support sales growth and smooth business operations. Acts as the key point of contact to resolve issues, ensure satisfaction, and maintain long-Retailer relationships.",
    photo:
      image8,
  },
];


  return (
    <div className="ourteam-wrapper">
      <div className="ourteam-container">
        {/* Heading */}
        <Reveal3D className="ourteam-heading">
          <h2>
            <KineticText>Meet Our Team</KineticText>
          </h2>
          <span className="divider"></span>
          <p>
            The people behind our vision, growth, and long-term success.
          </p>
        </Reveal3D>

        {/* Grid */}
        <div className="ourteam-grid">
          {staffMembers.map((member, idx) => (
            <SpotlightCard3D
              className="team-card"
              key={member.id}
              revealDirection={idx % 2 === 0 ? "left" : "right"}
              revealDelay={(idx % 4) * 0.08}
            >
              <div className="team-image">
                <img
                  src={member.photo}
                  alt={member.name}
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    e.target.src =
                      "https://via.placeholder.com/400x500?text=Faculty";
                  }}
                />
               </div>

              <div className="team-content">
                <h3>{member.name}</h3>
                <p className="qualification">{member.designation}</p>
                <p className="description">"{member.description}"</p>
              </div>
            </SpotlightCard3D>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OurTeam;
