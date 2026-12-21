import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BorderBeam, KineticText, Reveal3D } from "../Motion3D/index.js";

const FAQ_CATEGORIES = [
  {
    heading: "For Distributors",
    direction: "left",
    items: [
      {
        id: 1,
        question: "What is the EMI Locking App for distributors?",
        answer:
          "The EMI Locking App allows distributors to securely manage EMI plans for their clients, locking payments to prevent defaults and ensure timely collections.",
      },
      {
        id: 2,
        question: "How do I register as a distributor?",
        answer:
          "Visit our website, fill the distributor application form, and submit necessary documents for verification.",
      },
      {
        id: 3,
        question: "What commissions do distributors earn?",
        answer:
          "Distributors earn a percentage of the EMI collections, varying based on the plan and volume.",
      },
      {
        id: 4,
        question: "How to access distributor support?",
        answer:
          "Contact our distributor support team via email at support@emilockingapp.com or through the app's help section.",
      },
    ],
  },
  {
    heading: "For Retailer",
    direction: "right",
    items: [
      {
        id: 5,
        question: "How can retailers use the EMI Locking App?",
        answer:
          "Retailers can offer EMI options to customers, lock EMIs to secure payments, and manage collections through the app.",
      },
      {
        id: 6,
        question: "What are the benefits for retailers?",
        answer:
          "Increased sales through EMI options, reduced payment defaults, and better cash flow management.",
      },
      {
        id: 7,
        question: "How to set up EMI plans for customers?",
        answer:
          "Select the product, choose EMI tenure, and lock the plan in the app to generate a secure payment link.",
      },
      {
        id: 8,
        question: "How to handle customer EMI queries?",
        answer:
          "Use the app's dashboard to view EMI status, contact support for assistance, or guide customers through the app.",
      },
    ],
  },
  {
    heading: "For Customers",
    direction: "left",
    items: [
      {
        id: 9,
        question: "What is EMI Locking?",
        answer:
          "EMI Locking secures your installment payments, preventing changes or defaults once the plan is locked.",
      },
      {
        id: 10,
        question: "How to apply for an EMI?",
        answer:
          "Choose your product at a retailer, select EMI option, provide details, and complete verification to lock the plan.",
      },
      {
        id: 11,
        question: "How to lock my EMI plan?",
        answer:
          "After approval, confirm the plan in the app or via the link sent by the retailer to lock your EMI.",
      },
      {
        id: 12,
        question: "What if I need to change my plan?",
        answer:
          "Contact the retailer or app support before locking; changes are not allowed after locking for security.",
      },
    ],
  },
  {
    heading: "For Others",
    direction: "right",
    items: [
      {
        id: 13,
        question: "What is the EMI Locking App?",
        answer:
          "The EMI Locking App is a platform that enables secure EMI (Equated Monthly Installment) plans for purchases, locking payments to ensure timely collections.",
      },
      {
        id: 14,
        question: "How does EMI Locking work?",
        answer:
          "Once an EMI plan is approved and locked, the payment schedule is secured, preventing defaults and ensuring consistent cash flow for sellers.",
      },
      {
        id: 15,
        question: "Who can use the EMI Locking App?",
        answer:
          "Distributors, retailers, and customers can use the app. Partners and investors can also inquire for collaboration opportunities.",
      },
      {
        id: 16,
        question: "How to contact support?",
        answer:
          "Reach out to our support team at support@emilockingapp.com or visit the contact section on our website for assistance.",
      },
    ],
  },
];

function FaqHomeOne({ className }) {
  const [showQues, setQues] = useState(1);

  const openQuestion = (value) => {
    setQues((prev) => (prev === value ? 0 : value));
  };

  return (
    <>
      <section
        className={`appie-faq-area pb-95 ${className || ""}`}
        style={{ paddingTop: "150px" }}
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <Reveal3D className="appie-section-title text-center">
                <h3 className="appie-title">
                  <KineticText>Frequently asked questions</KineticText>
                </h3>
                <p>Different layouts and styles for team sections.</p>
              </Reveal3D>
            </div>
          </div>
          <div className="row">
            {FAQ_CATEGORIES.map((category, catIdx) => (
              <div className="col-lg-6" key={category.heading}>
                <Reveal3D
                  className="faq-accordion mt-30"
                  direction={category.direction}
                  delay={catIdx * 0.08}
                >
                  <div
                    className="kvs-faq-cat-pill"
                    style={{
                      background: "#2A4879",
                      color: "#ffffff",
                      padding: "12px 16px",
                      borderRadius: "6px",
                      textAlign: "center",
                      marginBottom: "20px",
                      fontWeight: "600",
                    }}
                  >
                    <h4 style={{ margin: 0, color: "#ffffff" }}>
                      {category.heading}
                    </h4>
                  </div>

                  <div
                    className="accrodion-grp faq-accrodion"
                    data-grp-name="faq-accrodion"
                  >
                    {category.items.map((item) => {
                      const isActive = showQues === item.id;
                      return (
                        <div
                          key={item.id}
                          className={`accrodion ${isActive ? "active" : ""}`}
                        >
                          <BorderBeam active={isActive} />
                          <div className="accrodion-inner">
                            <div
                              className="accrodion-title"
                              role="button"
                              tabIndex={0}
                              aria-expanded={isActive}
                              onClick={() => openQuestion(item.id)}
                              onKeyDown={(e) => {
                                if (e.key === "Enter" || e.key === " ") {
                                  e.preventDefault();
                                  openQuestion(item.id);
                                }
                              }}
                              style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: "12px",
                              }}
                            >
                              <h4>{item.question}</h4>
                              <i
                                className="fal fa-chevron-down kvs-faq-chevron"
                                aria-hidden="true"
                                style={{
                                  color: isActive ? "#295ee4" : "#2A4879",
                                  flexShrink: 0,
                                }}
                              />
                            </div>
                            <AnimatePresence initial={false}>
                              {isActive && (
                                <motion.div
                                  className="accrodion-content"
                                  style={{ display: "block", overflow: "hidden" }}
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{
                                    duration: 0.3,
                                    ease: [0.22, 1, 0.36, 1],
                                  }}
                                >
                                  <div className="inner">
                                    <p>{item.answer}</p>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </Reveal3D>
              </div>
            ))}

            <div className="col-lg-12">
              {/*  <div className="faq-text text-center pt-40">
                                <p>
                                    Can't find an answer?{' '}
                                    <a href="mailto:demo@gmail.com">Email us</a>
                                </p>
                            </div>*/}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default FaqHomeOne;
