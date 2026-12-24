import React from "react";

const ACCOUNT_LINKS = [
  { label: "Online Account Opening", href: "#online-account-opening" },
  { label: "Offline Account Opening", href: "#offline-account-opening" },
  { label: "Company, Partnership and HUF Account", href: "#company-huf-account" },
  { label: "Opening", href: "#opening" },
  { label: "NRI Account Opening", href: "#nri-account-opening" },
  { label: "Charges at Zerodha", href: "#charges-at-zerodha" },
  { label: "Zerodha IDFC FIRST Bank 3-in-1 Account", href: "#idfc-3-in-1-account" },
  { label: "Getting Started", href: "#getting-started" },
];

const TOPIC_CARDS = Array.from({ length: 6 }, (_, index) => ({
  id: index,
  title: "Account Opening",
  links: ACCOUNT_LINKS,
}));

function CreateTicket() {
  return (
    <div className="container">
      <div className="row p-5 md:p-12 mt-12 mb-12">  
        <h1 className="fs-2">To create a ticket, select a relevant topic</h1>
        {TOPIC_CARDS.map((topic) => (
          <div
            key={topic.id}
            className="col-12 sm:col-6 md:col-4 p-5 md:p-12 mt-2 mb-2"
          >
            <h4>
              <i className="fa fa-plus-circle" aria-hidden="true"></i>{" "}
              {topic.title}
            </h4>
            {topic.links.map((link) => (
              <React.Fragment key={link.href}>
                <a
                  href={link.href}
                  style={{ textDecoration: "none", lineHeight: "2.5" }}
                >
                  {link.label}
                </a>
                <br />
              </React.Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default CreateTicket;
