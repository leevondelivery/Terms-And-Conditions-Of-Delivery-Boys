"use client";

import React, { useState, useEffect } from "react";


const SunIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
);

const MoonIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
);







const ArrowUpIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline></svg>
);


// SVGs for Section Cards
const RelationshipIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
);

const EligibilityIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
);

const ServicesIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
);

const PaymentsIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
);

const ExpensesIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" ry="2"></rect><line x1="12" y1="4" x2="12" y2="20"></line><line x1="2" y1="12" x2="22" y2="12"></line></svg>
);

const WorkingHoursIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
);

const ConductIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
);

const SafetyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
);

const TerminationIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18.36 6.64a9 9 0 1 1-12.73 0"></path><line x1="12" y1="2" x2="12" y2="12"></line></svg>
);

const PrivacyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
);

const AcceptanceIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
);

interface Example {
  title: string;
  text: string;
}

interface Subsection {
  title: string;
  paragraphs: string[];
}

interface Section {
  id: string;
  num: string;
  title: string;
  icon: React.ComponentType;
  paragraphs: string[];
  subsections?: Subsection[];
  examples?: Example[];
}

const termsData: Section[] = [
  {
    id: "relationship",
    num: "Section 1",
    title: "Relationship",
    icon: RelationshipIcon,
    paragraphs: [
      "The Delivery Partner agrees and acknowledges that they are engaged with the Company solely as an independent service partner/independent contractor and not as an employee, worker, agent, joint venture partner, or legal representative of the Company. Nothing contained in this agreement shall be construed to create an employer–employee relationship, partnership, agency, or franchise between the Company and the Delivery Partner. The Delivery Partner shall have no authority to bind or represent the Company in any manner.",
      "The Delivery Partner is not entitled to any employee benefits including, but not limited to, provident fund (PF), employee state insurance (ESI), gratuity, paid leave, bonus, or insurance, unless expressly stated otherwise in writing.",
      "The Delivery Partner retains full control over their working hours, availability, and acceptance or rejection of delivery requests, subject to platform policies. The Delivery Partner shall be solely responsible for their own taxes, statutory obligations, safety, and conduct while providing delivery services through the platform."
    ],
    subsections: [
      {
        title: "Delivery Partner Conduct Toward Customers",
        paragraphs: [
          "The Delivery Partner agrees to interact with customers in a polite, respectful, and professional manner at all times while performing delivery services through the platform. The Delivery Partner shall not engage in any form of abusive language, harassment, discrimination, intimidation, or inappropriate behavior toward customers.",
          "The Delivery Partner shall respect customer privacy and shall not misuse customer contact details, address, or personal information for any purpose other than completing the delivery.",
          "The Delivery Partner must handle all orders carefully and hygienically and follow reasonable customer instructions related to delivery, subject to safety and legal considerations. Any complaints regarding misconduct, misbehavior, or violation of customer trust may result in suspension or termination of the Delivery Partner’s access to the platform."
        ]
      },
      {
        title: "Relationship Between Delivery Partner and Restaurant Owner",
        paragraphs: [
          "The Delivery Partner acknowledges that they do not have any employment, agency, partnership, or contractual relationship with any restaurant, vendor, or merchant listed on the platform. The Delivery Partner’s role is limited solely to the pickup and delivery of orders assigned through the platform.",
          "The Delivery Partner shall interact with restaurant owners and staff in a professional, respectful, and cooperative manner and shall not interfere with restaurant operations, pricing, food preparation, or business decisions.",
          "The Delivery Partner shall not collect any payment, tips, or charges directly from the restaurant unless expressly authorized through the platform. Any disputes, delays, or issues at the restaurant location must be reported through the platform support system, and the Delivery Partner shall not engage in arguments, misconduct, or unauthorized actions with restaurant staff."
        ]
      }
    ]
  },
  {
    id: "eligibility",
    num: "Section 2",
    title: "Eligibility for Delivery Partner",
    icon: EligibilityIcon,
    paragraphs: [
      "To register and operate as a Delivery Partner on the platform, an individual must meet the following eligibility requirements: the Delivery Partner must be at least 18 years of age and legally capable of entering into a binding agreement under applicable laws of India. The Delivery Partner must possess valid government-issued identification, such as Aadhaar and PAN, and a valid driving license and insurance for the motor vehicle is used for deliveries.",
      "The Delivery Partner must have legal ownership of, or authorized access to, a suitable vehicle (bike, scooter, or bicycle, as permitted by the platform) that is in good working condition and compliant with traffic laws. The Delivery Partner must have access to a smartphone with a functional camera, GPS, and reliable internet connectivity to use the platform. The Delivery Partner must also be medically fit to perform delivery services and capable of handling food orders safely and responsibly. The Company reserves the right to verify documents, conduct background checks where permitted by law, and approve or reject any application at its sole discretion."
    ],
    subsections: [
      {
        title: "Non-Eligibility and Disqualification",
        paragraphs: [
          "Without prejudice to any other rights of the Company under applicable laws, a person shall be deemed not eligible to register or continue as a Delivery Partner on the platform if such person:",
          "(a) is below eighteen (18) years of age or otherwise lacks legal capacity to enter into a binding contract as required under the;",
          "(b) fails to provide valid, accurate, and verifiable government-issued identification or holds an invalid, expired, suspended, or forged driving license in violation of the, where a motor vehicle is used;",
          "(c) does not have lawful ownership of, or authorized access to, a vehicle that is roadworthy and compliant with applicable traffic laws;",
          "(d) lacks access to a compatible smartphone, GPS, camera, or reliable internet connectivity required for platform operations;",
          "(e) is medically unfit or unable to safely perform delivery services or handle food in accordance with applicable health and safety standards;",
          "(f) fails background verification, where conducted, or is found to have engaged in fraud, theft, violence, or serious misconduct; or",
          "(g) violates platform policies, misuses customer or restaurant data, or engages in any unlawful or prohibited activity.",
          "The Company reserves the right, in accordance with applicable law, to reject, suspend, or deactivate such Delivery Partner’s access to the platform at its sole discretion, with or without prior notice, where legally permissible."
        ]
      }
    ]
  },
  {
    id: "services",
    num: "Section 3",
    title: "Services – Terms & Conditions for Delivery Partner",
    icon: ServicesIcon,
    paragraphs: [
      "The Delivery Partner agrees to provide delivery services through the platform in a timely, safe, and professional manner. The services shall include picking up food orders from designated restaurant partners, verifying the order details as displayed on the platform, and delivering such orders to customers at the specified delivery location.",
      "The Delivery Partner shall follow all instructions provided through the platform, including pickup and drop guidelines, delivery timelines, and safety protocols. The Delivery Partner agrees to handle all food items with due care, hygiene, and responsibility and shall not tamper with, consume, or alter any order.",
      "The Delivery Partner shall comply with all applicable laws, including traffic regulations under the applicable legislation, and shall ensure respectful conduct toward customers and restaurant staff at all times. In the event of delays, cancellations, customer unavailability, spillage, or any order-related issue, the Delivery Partner must promptly inform the platform support team and act in accordance with platform policies. Failure to provide services in accordance with these terms may result in suspension, penalties, or termination of access to the platform."
    ]
  },
  {
    id: "payments",
    num: "Section 4",
    title: "Payments",
    icon: PaymentsIcon,
    paragraphs: [
      "The Delivery Partner agrees and acknowledges that payments for delivery services shall be made strictly on a per-order basis, as determined and displayed by the platform from time to time, and that the Delivery Partner is not entitled to any fixed salary, wages, or guaranteed minimum income. The payout per order may vary based on factors such as distance, location, time, incentives, or platform policies.",
      "Payments shall be calculated only for successfully completed deliveries in accordance with platform records and shall be credited to the Delivery Partner’s registered bank account on a DAY BY DAY basis, as determined by the Company. The Delivery Partner understands that customer delivery charges, free delivery offers, or promotional discounts do not affect the Delivery Partner’s per-order payout.",
      "No GST shall be applicable on payouts made to the Delivery Partner; however, the Delivery Partner shall be solely responsible for payment of any applicable income tax or statutory dues arising from such earnings. The Company reserves the right to withhold, adjust, or recover payments in cases of fraud, fake deliveries, policy violations, order tampering, or unresolved customer or restaurant complaints, in accordance with applicable law and platform policies."
    ],
    examples: [
      {
        title: "Example (a)",
        text: "If a Delivery Partner marks an order as delivered without completing delivery, the payout for that order may be withheld and an equivalent amount may be recovered from future payouts."
      },
      {
        title: "Example (b)",
        text: "If an order is damaged, tampered with, or lost due to the Delivery Partner’s negligence, the Company may recover the cost of the order or compensation paid to the customer or restaurant by adjusting the Delivery Partner’s future earnings."
      }
    ]
  },
  {
    id: "expenses",
    num: "Section 5",
    title: "Expenses",
    icon: ExpensesIcon,
    paragraphs: [
      "The Delivery Partner agrees and acknowledges that all expenses incurred while providing delivery services through the platform, including but not limited to fuel costs, vehicle maintenance and repairs, mobile phone usage, internet/data charges, parking fees, traffic fines, and penalties, shall be borne solely by the Delivery Partner, unless expressly agreed otherwise in writing by the Company.",
      "The Delivery Partner shall ensure that their vehicle is maintained in a safe and roadworthy condition and fully compliant with the requirements of the applicable legislation, including valid registration, insurance, and pollution control certification, and shall be solely responsible for any violations, challans, or liabilities arising from non-compliance.",
      "The Delivery Partner further acknowledges that they are responsible for obtaining and maintaining personal accident insurance, health insurance, and motor vehicle insurance, as applicable, at their own cost. The Company does not provide any insurance coverage for the Delivery Partner unless expressly stated in writing. In the event of any accident, injury, illness, loss, damage, or death occurring while performing delivery services or otherwise, the Company shall not be liable for any medical expenses, compensation, damages, or claims arising therefrom, except to the extent required under applicable law."
    ]
  },
  {
    id: "working-hours",
    num: "Section 6",
    title: "Working Hours",
    icon: WorkingHoursIcon,
    paragraphs: [
      "The Delivery Partner acknowledges and agrees that engagement on the platform is on a voluntary, flexible, and non-exclusive basis, and that the Delivery Partner is free to determine their own working hours, availability, and acceptance or rejection of delivery requests through the platform.",
      "The Delivery Partner agrees to comply with all applicable laws while providing services, including traffic and safety regulations under the law and acknowledges that repeated unavailability, prolonged inactivity, or unreasonable rejection of delivery requests may affect order allocation, incentives, or continued access to the platform in accordance with platform policies.",
      "For reasons of public safety, operational efficiency, or legal compliance, the Company reserves the right to temporarily restrict platform access, impose mandatory rest periods, or limit working hours during extreme weather conditions, government restrictions, or other exceptional circumstances, without creating any obligation of employment or guaranteed earnings. Delivery partners must obey every applicable law, rule, or regulation while picking up, transporting, or dropping off orders. This includes general laws on business conduct, data privacy, and consumer protection, but emphasizes vehicle-related rules since deliveries involve driving."
    ]
  },
  {
    id: "conduct",
    num: "Section 7",
    title: "Conduct",
    icon: ConductIcon,
    paragraphs: [
      "The Delivery Partner agrees to conduct themselves in a lawful, professional, respectful, and ethical manner at all times while accessing or using the platform and while interacting with customers, restaurant partners, and the general public. The Delivery Partner shall not engage in any form of misconduct, harassment, abuse, discrimination, intimidation, violence, or inappropriate behavior, whether verbal, physical, or otherwise, and shall comply with applicable provisions of the and other applicable criminal laws. The Delivery Partner shall handle all orders with due care and hygiene and shall not tamper with, consume, damage, or misuse any food or delivery item.",
      "The Delivery Partner shall protect and not misuse any customer, restaurant, or company information, including personal data, contact details, or order information, and shall comply with applicable data protection and privacy laws, including as applicable. The Delivery Partner shall not use such information for any purpose other than completing the assigned delivery and shall not contact customers or restaurant staff outside the scope of delivery services.",
      "The Delivery Partner shall comply with all applicable laws, rules, and regulations while performing delivery services, including traffic and safety requirements under the and consumer-related laws obligations under the Any act of fraud, theft, impersonation, fake delivery confirmation, misuse of the platform, or violation of these terms may result in penalties, suspension, recovery of losses, or permanent deactivation of the Delivery Partner’s account, in addition to any legal action available to the Company under applicable law."
    ]
  },
  {
    id: "safety-liability",
    num: "Section 8",
    title: "Safety & Liability",
    icon: SafetyIcon,
    paragraphs: [
      "The Delivery Partner acknowledges and agrees that they are solely responsible for their personal safety, health, and well-being while providing delivery services through the platform. The Delivery Partner shall exercise due care, caution, and reasonable skill while performing deliveries and shall strictly comply with all applicable safety and traffic regulations, including those prescribed under the applicable legislation, and any rules made thereunder. The Delivery Partner shall ensure that their vehicle is maintained in a safe and roadworthy condition and that all required licenses, permits, insurance policies, and statutory compliances are valid at all times.",
      "The Delivery Partner further agrees that the Company does not provide any guarantee of safety and shall not be liable for any accident, injury, illness, loss, damage, delay, theft, or death suffered by the Delivery Partner or any third party while performing delivery services, except to the extent expressly required under applicable law. Nothing contained herein shall be construed as creating an employer–employee relationship or imposing liability on the Company under the applicable legislation, the applicable legislation, or any other labor or social security legislation.",
      "The Delivery Partner shall be solely responsible for any claims, penalties, fines, or legal proceedings arising out of their acts or omissions, including violations of traffic laws, negligence, or misconduct, and shall indemnify and hold harmless the Company from any losses, damages, costs, or liabilities arising therefrom, in accordance with the applicable legislation. The Company reserves the right to suspend or terminate access to the platform in the interest of safety, legal compliance, or public order."
    ]
  },
  {
    id: "termination",
    num: "Section 9",
    title: "Termination",
    icon: TerminationIcon,
    paragraphs: [
      "The Company reserves the right to suspend, deactivate, or terminate the Delivery Partner’s access to the platform, in whole or in part, at any time, with or without prior notice, in accordance with applicable law. Termination may occur for reasons including, but not limited to, violation of these Terms and Conditions, breach of platform policies, fraud, theft, fake or incomplete deliveries, misconduct toward customers or restaurant partners, repeated complaints, misuse of the platform, submission of false information, or non-compliance with applicable laws.",
      "The Delivery Partner may also voluntarily terminate their association with the Company at any time by discontinuing use of the platform."
    ]
  },
  {
    id: "data-privacy",
    num: "Section 10",
    title: "Data and Privacy",
    icon: PrivacyIcon,
    paragraphs: [
      "The Delivery Partner acknowledges that, in the course of providing delivery services through the platform, they may receive access to personal data, sensitive information, and confidential business information relating to customers, restaurant partners, and the Company. The Delivery Partner agrees to collect, access, use, store, process, and share such information strictly for the limited purpose of completing assigned deliveries and in accordance with applicable data protection and privacy laws.",
      "The Delivery Partner shall not misuse, disclose, sell, copy, retain, or exploit any data obtained through the platform for any unauthorized purpose, including personal, commercial, or promotional use, and shall not contact customers or restaurant partners outside the scope of delivery services. Any unauthorized access, data misuse, or breach of confidentiality may attract civil and criminal liability under applicable laws, including provisions relating to data protection and cyber offences under the applicable legislation.",
      "The Delivery Partner agrees to take reasonable security measures to protect data accessed through the platform, including safeguarding login credentials, preventing unauthorized access to devices, and immediately notifying the Company of any actual or suspected data breach. The Company shall not be liable for any loss, damage, or legal consequence arising from the Delivery Partner’s failure to comply with data protection obligations. These data protection and confidentiality obligations shall survive termination of the Delivery Partner’s association with the Company, in accordance with the applicable legislation."
    ]
  },
  {
    id: "acceptance",
    num: "Section 11",
    title: "Acceptance",
    icon: AcceptanceIcon,
    paragraphs: [
      "After getting signed up By creating an account, you agree to our terms and conditions."
    ]
  }
];

export default function Home() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Theme handler
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null;
    if (savedTheme) {
      document.documentElement.setAttribute("data-theme", savedTheme);
      setTimeout(() => setTheme(savedTheme), 0);
    } else {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      const initialTheme = prefersDark ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", initialTheme);
      setTimeout(() => setTheme(initialTheme), 0);
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  // Scroll listener for progress and back-to-top button
  useEffect(() => {
    const handleScroll = () => {
      // 1. Scroll progress bar
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
      
      // 2. Back to top visibility
      setShowBackToTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);




  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <div className="app-container">
      {/* Scroll Progress Indicator */}
      <div className="scroll-progress-container">
        <div className="scroll-progress-bar" style={{ width: `${scrollProgress}%` }}></div>
      </div>

      {/* Sticky Header */}
      <header className="app-header">
        <div className="header-content">
          <div className="logo-section">
            <div className="logo-icon">L</div>
            <div className="logo-text">
              <h1>LEEVON DELIVERY</h1>
              <p>Delivery Partner Hub</p>
            </div>
          </div>
          <div className="actions-section">


            <button className="icon-btn" onClick={toggleTheme} title="Toggle Light/Dark Theme">
              {theme === "light" ? <MoonIcon /> : <SunIcon />}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Headings */}
      <section className="hero-section">
        <h1 className="hero-title">Terms & Conditions of Service</h1>
        <div className="hero-meta">
          <span>
            <strong>Version:</strong> 2.4 (Active)
          </span>
          <span>
            <strong>Last Updated:</strong> June 27, 2026
          </span>
          <span>
            <strong>Region:</strong> India
          </span>
        </div>
      </section>

      {/* Main Single Column Layout */}
      <main className="main-layout">
        <article className="document-content">
          {termsData.map((section) => {
            const Icon = section.icon;
            return (
              <section
                key={section.id}
                id={section.id}
                className="doc-section"
              >
                <div className="section-header">
                  <div className="section-icon-wrapper">
                    <Icon />
                  </div>
                  <div className="section-title">
                    <span className="section-num">{section.num}</span>
                    <h2>{section.title}</h2>
                  </div>
                </div>

                <div className="section-body">
                  {section.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}

                  {/* Subsections rendering */}
                  {section.subsections && section.subsections.map((sub, sIdx) => (
                    <div key={sIdx} className="subsection">
                      <h3 className="subsection-title">
                        {sub.title}
                      </h3>
                      {sub.paragraphs.map((subP, subPIdx) => (
                        <p key={subPIdx}>{subP}</p>
                      ))}
                    </div>
                  ))}

                  {/* Examples rendering */}
                  {section.examples && (
                    <div className="examples-container">
                      {section.examples.map((ex, eIdx) => (
                        <div key={eIdx} className="example-card">
                          <h4 className="example-title">
                            {ex.title}
                          </h4>
                          <p className="example-content">
                            {ex.text}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </section>
            );
          })}

          {/* Support & Contact Card */}
          <section className="doc-section" style={{ borderLeft: "4px solid var(--accent)", background: "linear-gradient(135deg, var(--bg-card), rgba(var(--primary-rgb), 0.02))" }}>
            <div className="section-header" style={{ borderBottomColor: "var(--border)" }}>
              <div className="section-icon-wrapper" style={{ background: "rgba(16, 185, 129, 0.1)", color: "var(--accent)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              </div>
              <div className="section-title">
                <span className="section-num" style={{ color: "var(--accent)" }}>Support</span>
                <h2>Contact &amp; Assistance</h2>
              </div>
            </div>
            <div className="section-body">
              <p>For any queries, clarifications, or reporting violations regarding these Terms and Conditions, please contact Leevon delivery LLP support:</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.5rem", marginTop: "1.5rem" }}>
                <div style={{ background: "var(--bg-primary)", padding: "1.25rem", borderRadius: "var(--radius-sm)", border: "1px solid var(--border)", display: "flex", alignItems: "center", gap: "1rem" }}>
                  <div style={{ background: "var(--bg-secondary)", width: "40px", height: "40px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--primary)" }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                  </div>
                  <div>
                    <div style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>Mobile Number</div>
                    <div style={{ fontWeight: 600, color: "var(--text-primary)" }}>+91 7207610235</div>
                  </div>
                </div>
                <div style={{ background: "var(--bg-primary)", padding: "1.25rem", borderRadius: "var(--radius-sm)", border: "1px solid var(--border)", display: "flex", alignItems: "center", gap: "1rem" }}>
                  <div style={{ background: "var(--bg-secondary)", width: "40px", height: "40px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--primary)" }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                  </div>
                  <div>
                    <div style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>Email Address</div>
                    <div style={{ fontWeight: 600, color: "var(--text-primary)" }}><a href="mailto:support@leevondelivery.in" style={{ color: "inherit", textDecoration: "underline" }}>support@leevondelivery.in</a></div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </article>
      </main>

      {/* Back to Top Floating Button */}
      <button className={`back-to-top ${showBackToTop ? "show" : ""}`} onClick={handleBackToTop} title="Back to Top">
        <ArrowUpIcon />
      </button>

      {/* Footer */}
      <footer className="app-footer">
        <p>© 2026 Leevon delivery LLP. All Rights Reserved.</p>
        <p>Subject to jurisdiction of laws of India.</p>
      </footer>
    </div>
  );
}
