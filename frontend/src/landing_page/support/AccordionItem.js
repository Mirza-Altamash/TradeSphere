import React from "react";

const AccordionItem = ({ title, items, index }) => {
  return (
    <div className="accordion-item mb-3 border rounded">
      <h2 className="accordion-header">
        <button
          className="accordion-button collapsed fw-semibold"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target={`#collapse${index}`}
        >
          {title}
        </button>
      </h2>

      <div
        id={`collapse${index}`}
        className="accordion-collapse collapse"
        data-bs-parent="#supportAccordion"
      >
        <div className="accordion-body">
          {items.length > 0 ? (
            <ul className="list-unstyled">
              {items.map((item, i) => (
                <li key={i} className="mb-2 text-primary">
                  • {item}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted">No items available</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AccordionItem;