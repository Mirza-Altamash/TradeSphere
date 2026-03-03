import React from "react";
import AccordionItem from "./AccordionItem";

const SupportPage = () => {
  const data = [
    {
      title: "Account Opening",
      items: [
        "Resident individual",
        "Minor",
        "Non Resident Indian (NRI)",
        "Company, Partnership, HUF and LLP",
        "Glossary",
      ],
    },
    {
      title: "Your Zerodha Account",
      items: [
        "Your Profile",
        "Account modification",
        "Client Master Report (CMR) and Depository Participant (DP)",
        "Nomination",
        "Transfer and conversion of securities",
      ],
    },
    {
      title: "Kite",
      items: [
        "IPO",
        "Trading FAQs",
        "Margin Trading Facility (MTF) and Margins",
        "Charts and orders",
        "Alerts and Nudges",
        "General",
      ],
    },
    {
      title: "Funds",
      items: [
        "Add money",
        "Withdraw money",
        "Add bank accounts",
        "eMandates",
      ],
    },
    {
      title: "Console",
      items: [
        "Portfolio",
        "Corporate actions",
        "Funds statement",
        "Reports",
        "Profile",
        "Segments",
      ],
    },
  ];

  return (
    
    <div className="container mt-5">
      <div className="row">
        {/* LEFT SIDE */}
        <div className="col-md-8">
          <div className="accordion" id="supportAccordion">
            {data.map((section, index) => (
              <AccordionItem
                key={index}
                index={index}
                title={section.title}
                items={section.items}
              />
            ))}
          </div>
        </div>

        {/* RIGHT SIDE (Quick Links) */}
        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-header fw-bold">Quick links</div>
            <ul className="list-group list-group-flush">
              <li className="list-group-item">1. Track account opening</li>
              <li className="list-group-item">2. Track segment activation</li>
              <li className="list-group-item">3. Intraday margins</li>
              <li className="list-group-item">4. Kite user manual</li>
              <li className="list-group-item">5. Learn how to create a ticket</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupportPage;