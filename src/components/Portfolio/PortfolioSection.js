/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import Link from "next/link";
import { FiExternalLink } from "react-icons/fi";
import styles from "./PortfolioSection.module.css";

const Portfolio = () => {
  const [activeTab, setActiveTab] = useState("ai");
  const [hoveredItem, setHoveredItem] = useState(null);

  // Portfolio items data
  const portfolioItems = [
    // ── LIVE AI PROJECTS (real, working links first) ──
    {
      id: 27,
      title: "Runlium - AI Business Operating System",
      description:
        "An AI-powered business operating system combining CRM, projects, finance, and support with autonomous AI agents that handle the busy work.",
      category: "ai",
      image: "/images/portfolio/runlium-ai-os.webp",
      link: "https://runlium.cloud",
    },
    {
      id: 45,
      title: "InvoPrompt - AI Invoice Generator",
      description:
        "Describe the work in plain English and get a correct, print-ready invoice: line items, discounts, deposits, tax and due dates. Built with Next.js, Neon Postgres and Gemini.",
      category: "ai",
      image: "/images/portfolio/invoprompt-ai-invoice.webp",
      link: "https://invoprompt.vercel.app",
    },
    {
      id: 17,
      title: "VieroMind",
      description:
        "Licensed therapists and private AI tools in one place. Your path to mental wellness, designed for regional realities.",
      category: "ai",
      image: "/images/portfolio/vieromind.webp",
      link: "https://vieromind.com",
    },
    {
      id: 18,
      title: "Jalish Fine Jewelry",
      description:
        "Luxury fine jewelry e-commerce platform showcasing handcrafted bespoke pieces. Timeless elegance, refined.",
      category: "ai",
      image: "/images/portfolio/jalish-fine-jewelry.webp",
      link: "https://jalish.manus.space",
    },
    {
      id: 19,
      title: "RoundTable VierOMind",
      description:
        "Invitation-only strategic convening portal defining a scalable mental health system for Pakistan's 240 million citizens.",
      category: "ai",
      image: "/images/portfolio/roundtable-pakistan.webp",
      link: "https://roundtablevieromind.manus.space",
    },
    {
      id: 20,
      title: "Viero Academy: Clinical Document Engine",
      description:
        "AI-powered clinical document engine that extracts structure from PDF/Word files and generates professional print-ready PDFs.",
      category: "ai",
      image: "/images/portfolio/clinical-document-engine.webp",
      link: "https://vieroacademy.manus.space",
    },
    {
      id: 21,
      title: "FileConv Pro",
      description:
        "Free online file conversion platform with 20+ tools for PDF, Word, images, and Markdown. Fast, free, no sign-up required.",
      category: "ai",
      image: "/images/portfolio/fileconv-pro.webp",
      link: "https://fileconvpro.manus.space",
    },
    // ── UPWORK PROJECT CATALOG / SERVICE OFFERINGS (no live demo yet) ──
    {
      id: 22,
      title: "AI Voice Agents",
      description:
        "Conversational AI voice agents for appointment booking and lead qualification. They handle inbound calls, qualify leads, and book appointments automatically.",
      category: "ai",
      image: "/images/portfolio/ai-voice-agents.webp",
      link: "https://www.upwork.com/services/product/development-it-an-ai-voice-agent-for-appointment-booking-and-lead-qualification-2101998681219064640",
    },
    {
      id: 23,
      title: "AI SaaS MVP Development",
      description:
        "End-to-end AI SaaS MVP development with Next.js, Node.js, and OpenAI, taking an idea from modern architecture to a scalable, launch-ready product.",
      category: "ai",
      image: "/images/portfolio/ai-saas-mvp.webp",
      link: "https://www.upwork.com/services/product/development-it-a-full-stack-ai-saas-mvp-built-with-next-js-node-js-and-openai-2101981506654201587",
    },
    {
      id: 24,
      title: "Business Automation",
      description:
        "Custom workflow automation built with n8n, Zapier, and GoHighLevel, connecting forms, CRM, analytics, and notifications into one hands-off pipeline.",
      category: "ai",
      image: "/images/portfolio/business-automation.webp",
      link: "https://www.upwork.com/services/product/development-it-a-custom-business-automation-system-built-in-n8n-zapier-or-gohighlevel-2102011445555307393",
    },
    {
      id: 25,
      title: "Custom AI Agent Development",
      description:
        "Multi-agent AI systems with retrieval-augmented generation and shared memory, where specialized research, automation, and analytics agents plan and execute together.",
      category: "ai",
      image: "/images/portfolio/custom-ai-agent-development.webp",
      link: "https://www.upwork.com/services/product/development-it-a-custom-ai-agent-system-that-automates-your-business-workflows-2101990858330022785",
    },
    {
      id: 26,
      title: "Financial Data Pipeline Optimization",
      description:
        "High-performance financial data pipeline built with DuckDB and the Polygon market data API, handling ingestion, transformation, and analysis at scale.",
      category: "ai",
      image: "/images/portfolio/financial-data-pipeline.webp",
      link: "https://www.upwork.com/freelancers/~01a0f6706306d9fb3a",
    },
    {
      id: 31,
      title: "AI Automation & Chatbot Development",
      description:
        "Automation and custom chatbot development using n8n, Zapier, and conversational AI to handle repetitive tasks and customer interactions.",
      category: "ai",
      image: "/images/portfolio/ai-automation-chatbots.webp",
      link: "https://www.upwork.com/services/product/development-it-a-expert-in-ai-automation-n8n-zapier-and-chatbot-development-2015476523463718841",
    },
    {
      id: 32,
      title: "Power BI Dashboards & Business Reporting",
      description:
        "Expert-level Power BI dashboards and automated business reporting for real estate and e-commerce data analysis.",
      category: "ai",
      image: "/images/portfolio/power-bi-dashboards.webp",
      link: "https://www.upwork.com/services/product/development-it-expert-level-power-bi-dashboards-data-analysis-for-real-estate-e-commerce-1831997641379062844",
    },
    // ── OTHER AI PROJECTS ──
    {
      id: 3,
      title: "RAG GPT Implementation",
      description:
        "Custom Retrieval-Augmented Generation system for enhanced AI question answering capabilities.",
      category: "ai",
      image: "/images/portfolio/rag-gpt.webp",
      link: "https://drive.google.com/drive/folders/1fuE7Ip5eKscjx7KLOxQSVn2syGI99aoS?usp=sharing",
    },
    {
      id: 9,
      title: "Oriole AI Suite",
      description: "A suite of AI tools for different types of AI Solutions.",
      category: "ai",
      image: "/images/portfolio/oriole-ai-suite.webp",
      link: "https://drive.google.com/drive/folders/14dmt4xgYLAa8PY6sw8Nl8vVcWMm6AR3T?usp=sharing",
    },
    {
      id: 12,
      title: "Mouse Behavior Authentication System",
      description:
        "An AI-powered authentication system that verifies users based on their mouse movement patterns and behaviors.",
      category: "ai",
      image: "/images/portfolio/mouse-behavior-authentication.webp",
      link: "https://github.com/jawad4605/browser_behaviour?tab=readme-ov-file",
    },
    {
      id: 13,
      title: "Sentiment Analysis System",
      description:
        "A natural language processing (NLP) system that analyzes text data to determine emotions, opinions, and sentiments.",
      category: "ai",
      image: "/images/portfolio/sentiment-analysis.webp",
      link: "https://github.com/jawad4605/sentimential_analysis",
    },
    {
      id: 14,
      title: "AI Automation System",
      description:
        "An AI-driven automation platform designed to streamline tasks, improve efficiency, and reduce human intervention.",
      category: "ai",
      image: "/images/portfolio/ai-automation-system.webp",
      link: "https://github.com/jawad4605/sentimential_analysis",
    },
    {
      id: 15,
      title: "Delivery Boy Tracking System",
      description:
        "A real-time tracking and monitoring system for delivery personnel to enhance logistics efficiency and transparency.",
      category: "ai",
      image: "/images/portfolio/delivery-tracking-system.webp",
      link: "https://github.com/jawad4605/delivery_efficiency_dashboard/tree/main",
    },
    {
      id: 16,
      title: "AI Story Book Generator",
      description:
        "An AI tool that generates creative and engaging children's storybooks with unique plots, illustrations, and narration.",
      category: "ai",
      image: "/images/portfolio/ai-story-book-generator.webp",
      link: "https://drive.google.com/drive/folders/1kGA40-m_qeZRJjukfuSc9pHC1AyotwAO?usp=sharing",
    },
    // ── WEBSITES / SOFTWARES ──
    {
      id: 28,
      title: "MicroTech - Business Management Platform",
      description:
        "A custom business management platform unifying operations, clients, inventory, and reporting, with built-in workflow automation in one system.",
      category: "website",
      image: "/images/portfolio/microtech-platform.webp",
      link: "https://microtech-silk.vercel.app/",
    },
    {
      id: 29,
      title: "Al Mehar Girls College & School System",
      description:
        "An education website and school management platform covering admissions, academics, faculty profiles, and student life.",
      category: "website",
      image: "/images/portfolio/almehar-college-system.webp",
      link: "https://sms.runlium.cloud/sites/al-mehar-girls-college-and-school-system",
    },
    {
      id: 30,
      title: "Lume POS - Smart POS & Operations Platform",
      description:
        "A modern point-of-sale and operations platform for food and beverage businesses, covering orders, inventory, sales analytics, and staff management.",
      category: "website",
      image: "/images/portfolio/lume-pos.webp",
      link: "https://lume-pos-two.vercel.app/",
    },
    {
      id: 1,
      title: "Educational Platform",
      description:
        "An interactive learning management system with course creation, student tracking, and progress analytics.",
      category: "website",
      image: "/images/portfolio/website1.png",
      link: "https://drive.google.com/drive/folders/1BW5oJHDd778ssGx5Dk5QGlImMhJXqM3S?usp=sharing",
    },
    {
      id: 2,
      title: "Healthcare Dashboard",
      description:
        "Comprehensive medical dashboard for patient management, appointment scheduling, and health analytics.",
      category: "website",
      image: "/images/portfolio/website3.png",
      link: "https://drive.google.com/drive/folders/1UmYP7bAF-eWHDuh4yzyeb6EkzvQ-qYvU?usp=sharing",
    },
    {
      id: 8,
      title: "Medical Lab Dashboard",
      description:
        "Comprehensive medical dashboard for patient report management and health analytics.",
      category: "website",
      image: "/images/portfolio/website6.png",
      link: "https://drive.google.com/drive/folders/1qoP2MpSos2iMC1lHTtrcc_qnGIvNDGcl?usp=sharing",
    },
    {
      id: 10,
      title: "Software Agency Website",
      description:
        "A software development agency website for showcase their portfolio and services.",
      category: "website",
      image: "/images/portfolio/website10.png",
      link: "https://drive.google.com/drive/folders/1L-hNyxhSeWq-kFlie6USVEiU8S0ZXLkk?usp=sharing",
    },
    {
      id: 11,
      title: "Stock Managment System",
      description:
        "A stock management system for tracking and managing stocks and inventory.",
      category: "website",
      image: "/images/portfolio/website11.png",
      link: "https://drive.google.com/drive/folders/1GTkdqhRf8jpA5SqwZHyaYxvBgueQDI8X?usp=sharing",
    },
    // ── MOBILE APPS ──
    {
      id: 4,
      title: "Medical AI Assistant",
      description:
        "Mobile application providing AI-powered medical diagnosis support and health recommendations.",
      category: "mobile",
      image: "/images/portfolio/mobileapp1.jpeg",
      link: "https://drive.google.com/drive/folders/1FBdZgRyP9VlcVN4-GS-8hbP1WrjrdAxY?usp=sharing",
    },
    {
      id: 5,
      title: "Weather Monitoring App",
      description:
        "Real-time weather forecasting application with location-based alerts and historical data analysis.",
      category: "mobile",
      image: "/images/portfolio/mobileapp2.jpeg",
      link: "https://drive.google.com/drive/folders/1ZbxgHiOTyZvPCKrMQJhww-nBtCL1MTsL?usp=sharing",
    },
    {
      id: 6,
      title: "Weather Monitoring App 2",
      description:
        "Real-time weather forecasting application with location-based alerts and historical data analysis.",
      category: "mobile",
      image: "/images/portfolio/mobileapp3.jpeg",
      link: "https://drive.google.com/drive/folders/1XEFMZGQdSaH7-My0HdN7t4RXZEKZ_lU4?usp=sharing",
    },
    {
      id: 7,
      title: "Sales Tracking App",
      description:
        "Field sales monitoring application with GPS tracking, visit logging, and performance analytics.",
      category: "mobile",
      image: "/images/portfolio/mobileapp4.jpeg",
      link: "https://drive.google.com/drive/folders/1FnOEAqXktpNMbopkdy9X49WbZGGlMEtm?usp=sharing",
    },
    // ── N8N / AUTOMATION PROJECTS ──
    {
      id: 33,
      title: "AI Blog Automation System",
      description:
        "AI writes and auto-publishes blog content on a schedule, taking a topic from draft to a live post without manual steps.",
      category: "automation",
      image: "/images/portfolio/ai-blog-automation.webp",
      link: "https://drive.google.com/drive/folders/1HASgoZY2tvG_O9NEljZpHME9VEQYJf1U",
    },
    {
      id: 34,
      title: "Estate Planning Content Automation",
      description:
        "AI blog content generation for an estate planning firm, turning property data into published WordPress articles.",
      category: "automation",
      image: "/images/portfolio/estate-planning-content.webp",
      link: "https://drive.google.com/drive/folders/1-R_rQxQ_HM8O8RtaVaA1PI7zittPz9Qp",
    },
    {
      id: 35,
      title: "AI Image Generation & Automated Branding",
      description:
        "AI-generated imagery with automated branding, producing on-brand visual assets without a manual design pass.",
      category: "automation",
      image: "/images/portfolio/ai-image-branding.webp",
      link: "https://drive.google.com/drive/folders/1U8GYhosyL7x0yk7xj592Zn6yENBJpoOr",
    },
    {
      id: 36,
      title: "AI-Powered Sales Automation System",
      description:
        "Leads move through an AI-powered sales funnel automatically, from first contact to a closed deal.",
      category: "automation",
      image: "/images/portfolio/ai-sales-automation.webp",
      link: "https://drive.google.com/drive/folders/1R1Gujyx-48caiWV09hZuUfL2TLebZBnF",
    },
    {
      id: 37,
      title: "Apollo Lead Generation & AI Outreach Automation",
      description:
        "Finds qualified leads through Apollo and runs AI-driven outreach automatically, with no manual prospecting.",
      category: "automation",
      image: "/images/portfolio/apollo-lead-generation.webp",
      link: "https://drive.google.com/drive/folders/1sKzLMtGJl3QnyPSc7UzqYSPgRFspQgBb",
    },
    {
      id: 38,
      title: "Automated Email Reply Generation",
      description:
        "AI reads incoming email and drafts the reply automatically, built for the Candio project.",
      category: "automation",
      image: "/images/portfolio/candio-email-reply.webp",
      link: "https://drive.google.com/drive/folders/1OwM-_DmKI8hGKtmZEKioAXDaotYV0U8s",
    },
    {
      id: 39,
      title: "Property Deal-Analysis Forms (BRRR/BTL/Flip/HMO)",
      description:
        "Automated deal-analysis forms for the Italy Walls property team, covering BRRR, BTL, Flip, and HMO strategies.",
      category: "automation",
      image: "/images/portfolio/italy-walls-deal-analysis.webp",
      link: "https://drive.google.com/drive/folders/1oH0incDdqrFOrLU758Sov1if7OZffHiU",
    },
    {
      id: 40,
      title: "Swiss Invoicing & Therapy Confirmation Automation",
      description:
        "Swiss QR-bill invoicing connected to automated therapy appointment confirmations, built for the Laurence Project.",
      category: "automation",
      image: "/images/portfolio/laurence-invoicing.webp",
      link: "https://drive.google.com/drive/folders/1MHbsMVMRaWEm5hVo1-xvhxKFHRR0i4S_",
    },
    {
      id: 41,
      title: "Shopify Order Processing Automation",
      description:
        "Automated order processing for the Poketrio Shopify store, from purchase to fulfillment with no manual handling.",
      category: "automation",
      image: "/images/portfolio/poketrio-shopify.webp",
      link: "https://drive.google.com/drive/folders/1ac1OmTom2Jek2gc-NS5ML-tY7rwBOxsH",
    },
    {
      id: 42,
      title: "SEO Automation",
      description:
        "Automated content, ranking checks, and keyword tracking, keeping SEO performance monitored without manual reporting.",
      category: "automation",
      image: "/images/portfolio/seo-automation.webp",
      link: "https://drive.google.com/drive/folders/1Eno2vYOC3-2_QkWhobWSRTdlm07c4guB",
    },
    {
      id: 43,
      title: "Legal Reel Automation",
      description:
        "Legal content automatically turned into short-form video reels and posted to social media for a legal practice.",
      category: "automation",
      image: "/images/portfolio/legal-reel-automation.webp",
      link: "https://drive.google.com/drive/folders/1IYclIZRXn-OZEkokVWGovPy0Qd_7Pwz-",
    },
    {
      id: 44,
      title: "WhatsApp AI Chatbot",
      description:
        "An AI chatbot that handles automated conversations over WhatsApp, answering and routing messages without a human on the line.",
      category: "automation",
      image: "/images/portfolio/whatsapp-chatbot.webp",
      link: "https://drive.google.com/drive/folders/1vp4AYjDeWTI_3WVwCKYYtICqPydvkSnc",
    },
  ];

  // Filter items based on active tab
  const filteredItems =
    activeTab === "all"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeTab);

  // Tab data
  const tabs = [
    { id: "ai", label: "AI Solutions" },
    { id: "automation", label: "Automation" },
    { id: "website", label: "Websites / Softwares" },
    { id: "mobile", label: "Mobile Apps" },
    // { id: "uiux", label: "UI/UX Design" },
  ];

  return (
    <section className={styles.portfolio} id="portfolio">
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>My Portfolio</h2>
          <p className={styles.sectionSubtitle}>
            Selected projects I have worked on
          </p>
        </div>

        {/* Portfolio Tabs */}
        <div className={styles.tabsContainer}>
          <div className={styles.tabs}>
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`${styles.tab} ${
                  activeTab === tab.id ? styles.active : ""
                }`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
                <span className={styles.tabIndicator}></span>
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div
          className={`${styles.portfolioGrid} ${
            activeTab === "mobile" ? styles.mobileGrid : ""
          }`}
        >
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className={`${styles.portfolioItem} ${
                item.category === "mobile"
                  ? styles.mobileItem
                  : styles.websiteItem
              }`}
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <Link
                href={item.link}
                className={styles.portfolioLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className={styles.portfolioImageWrapper}>
                  {item.category === "mobile" && (
                    <div className={styles.mobileFrame}>
                      <div className={styles.mobileScreen}>
                        <img
                          src={item.image}
                          alt={item.title}
                          className={styles.portfolioImage}
                        />
                      </div>
                    </div>
                  )}
                  {item.category !== "mobile" && (
                    <img
                      src={item.image}
                      alt={item.title}
                      className={styles.portfolioImage}
                    />
                  )}
                  <div
                    className={`${styles.portfolioOverlay} ${
                      hoveredItem === item.id ? styles.hovered : ""
                    }`}
                  >
                    <div className={styles.portfolioContent}>
                      <h3 className={styles.portfolioTitle}>{item.title}</h3>
                      <p className={styles.portfolioDescription}>
                        {item.description}
                      </p>
                      <span className={styles.viewProject}>
                        View Project{" "}
                        <FiExternalLink className={styles.externalIcon} />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
