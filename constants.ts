import { ResumeData } from './types';

export const RESUME_DATA: ResumeData = {
  name: "Muhammed Ahmed",
  title: "CTO & Data Ecosystem Architect",
  summary: "I don't just manage data; I engineer the nervous systems of modern business. As a CTO with a deep-code background and a Media Buyer's mindset, I bridge the gap between abstract strategy and raw technical execution. I specialize in architecting self-healing ETL pipelines, building AI-augmented automation engines on GCP, and designing bespoke internal tools that eliminate operational friction. If there is a manual process slowing down revenue, I automate it. If there is data hidden in silos, I unify it.",
  contact: {
    phone: "+201021511938",
    email: "jameswary0@gmail.com",
    linkedin: "linkedin.com/in/muhammed-ahmed-472ab9245/",
    location: "Global / Remote"
  },
  competencies: [
    {
      category: "Data Engineering",
      skills: ["ETL/ELT", "Adverity", "BigQuery", "Python", "SQL", "Airflow"],
      level: 98
    },
    {
      category: "Cloud & DevOps",
      skills: ["GCP", "AWS", "Serverless", "Docker", "CI/CD", "Terraform"],
      level: 90
    },
    {
      category: "Marketing Science",
      skills: ["Media Buying", "Meta Ads", "Google Ads", "Attribution", "CAPI"],
      level: 95
    },
    {
      category: "BI & Analytics",
      skills: ["Tableau", "PowerBI", "Looker Studio", "DAX", "Data Modeling"],
      level: 92
    },
    {
      category: "Leadership",
      skills: ["Tech Strategy", "Team Building", "Agile", "Product Mgmt"],
      level: 95
    }
  ],
  experience: [
    {
      id: 1,
      role: "Chief Technology Officer",
      company: "Orbit Interactive",
      location: "Miami, Florida (Remote)",
      period: "Nov 2024 – Present",
      achievements: [
        "Orchestrated a complete digital transformation, migrating legacy manual workflows into a fully automated cloud infrastructure.",
        "Architected the 'Single Source of Truth' marketing ecosystem using Adverity to ingest data from 15+ ad platforms into BigQuery.",
        "Built a proprietary AI Agent system using OpenAI & Gemini APIs within n8n workflows to auto-generate ad copy and route leads, slashing error rates from 60% to under 15%.",
        "Lead a cross-functional team of developers and analysts, establishing rigorous code review standards and CI/CD pipelines.",
        "Developed a custom Internal Order Management System (OMS) using Appsmith and GCP Cloud Functions, replacing spreadhseets with a robust application layer."
      ]
    },
    {
      id: 2,
      role: "Senior Data Analyst",
      company: "Orbit Interactive",
      location: "Miami, Florida (Remote)",
      period: "Jun 2023 – Nov 2024",
      achievements: [
        "Revolutionized client reporting by building standardized, dynamic Looker Studio dashboards that update in real-time.",
        "Prototyped the initial Python ETL scripts that eventually evolved into the company's core data product.",
        "Conducted deep cohort analysis and CLV modeling to guide 7-figure ad spend allocation."
      ]
    },
    {
      id: 3,
      role: "BI Consultant & Data Visualization Expert (Freelance)",
      company: "Upwork & Toptal",
      location: "Global Remote",
      period: "Jan 2023 – Present",
      achievements: [
        "Architected enterprise-grade BI solutions using Tableau for financial clients, integrating multiple data sources for real-time P&L monitoring.",
        "Developed complex data models in PowerBI using advanced DAX calculations to forecast retail inventory needs with 95% accuracy.",
        "Created white-labeled Looker Studio reporting suites for digital agencies, standardizing performance visualization across 50+ end-clients.",
        "Migrated legacy Excel reporting infrastructure to automated cloud-based dashboards, reducing manual reporting time by 40+ hours per month."
      ]
    },
    {
      id: 4,
      role: "International Account Advisor",
      company: "VOIS",
      location: "Remote",
      period: "Feb 2022 – Feb 2023",
      achievements: [
        "Diagnosed complex technical connectivity issues for enterprise clients, serving as the bridge between Tier 1 support and network engineering.",
        "Maintained 98% CSAT score while handling high-pressure outage scenarios."
      ]
    },
    {
      id: 5,
      role: "Marketing Specialist",
      company: "Outsourcing Skill",
      location: "Remote",
      period: "Jan 2020 – Oct 2020",
      achievements: [
        "Executed data-driven A/B testing on ad creatives, optimizing CTR by 15% across social channels.",
        "Managed budget allocation based on ROAS performance data."
      ]
    }
  ],
  education: [
    {
      degree: "B.Sc. Data Science & Artificial Intelligence",
      institution: "AOU Egypt | OU UK",
      year: "2020 – 2024"
    }
  ],
  languages: ["English (Native/Fluent)", "Arabic (Native)"],
  technicalSections: [
    {
      id: "marketing-expertise",
      title: "Digital Marketing & Media Buying",
      subtitle: "I Don't Just Measure ROI, I Drive It",
      icon: "target",
      description: "Unusual for a CTO, I possess deep operational expertise in Media Buying. I have personally managed significant ad spend across Meta, Google, and TikTok. I understand the auction algorithms, bid strategies, and creative fatigue cycles. This allows me to build data tools that actually solve media buyer problems—because I am one. I speak the language of CAC, ROAS, and MER fluently.",
      tools: ["Meta Ads Manager", "Google Ads", "TikTok Ads", "DV360", "LinkedIn Campaign Manager", "Conversion API (CAPI)", "Pixel Tracking"]
    },
    {
      id: "connectivity",
      title: "Universal Data Connectivity",
      subtitle: "60+ Platform Connectors & API Integration",
      icon: "network",
      description: "Silos kill insights. I specialize in building 'Universal Dashboards' that ingest data from every corner of the marketing stack. Using Adverity and custom API connectors, I harmonize data from over 60 platforms—CRM, Social, Search, Programmatic, and Email—into a single coherent narrative. I build the bridges that allow data to flow freely from source to decision-maker.",
      tools: ["Adverity", "Supermetrics", "Funnel.io", "API Connectors", "Rest API", "GraphQL", "OAuth2 Authentication"]
    },
    {
      id: "etl-pipelines",
      title: "Advanced ETL Architecture",
      subtitle: "From Chaos to Structured Clarity",
      icon: "database",
      description: "Data is useless if it's messy. I specialize in building robust ETL/ELT pipelines that ingest millions of rows from fragmented sources (Meta Ads, TikTok, Shopify, CRMs). I use Adverity for enterprise-grade ingestion and custom Python scripts (Pandas/Polars) for complex transformations, ensuring 99.9% data integrity before it ever hits the warehouse.",
      tools: ["Adverity", "Python (Pandas)", "SQL Transformations", "Data Warehousing", "API Integration", "JSON/XML Parsing"]
    },
    {
      id: "gcp-automation",
      title: "GCP & Cloud Automation",
      subtitle: "Serverless Scalability at the Core",
      icon: "cloud",
      description: "My infrastructure of choice is Google Cloud Platform. I don't just 'use' the cloud; I architect event-driven ecosystems. I leverage Cloud Functions for microservices, Pub/Sub for asynchronous messaging, and Cloud Scheduler for precise cron jobs. Whether it's spinning up ephemeral containers or managing IAM roles for security, I treat infrastructure as code.",
      tools: ["Google Cloud Platform", "Cloud Functions", "Pub/Sub", "BigQuery", "Cloud Run", "Vertex AI", "IAM Security"]
    },
    {
      id: "marketing-analytics",
      title: "Marketing Intelligence & Dashboards",
      subtitle: "Visualizing the Pulse of Business",
      icon: "chart",
      description: "I translate raw logs into executive insights. My approach to dashboarding goes beyond simple charts; I build interactive applications within Looker Studio and PowerBI. I've designed over 4,500 dynamic reports that allow stakeholders to drill down from high-level ROAS to ad-level creative performance in seconds.",
      tools: ["Looker Studio", "Google Analytics 4 (GA4)", "PowerBI", "Tableau", "Supermetrics", "Funnel Analysis", "Attribution Modeling"]
    },
    {
      id: "low-code",
      title: "Low-Code Engineering",
      subtitle: "Rapid Internal Tool Development",
      icon: "code",
      description: "Why spend weeks building a UI when you can ship in days? I heavily utilize enterprise low-code platforms like Appsmith and Retool to build sophisticated Internal Order Management Systems (OMS) and Admin Panels. These tools connect directly to my SQL databases and APIs, allowing operations teams to manage data safely without touching production DBs.",
      tools: ["Appsmith", "Retool", "FlutterFlow", "Make.com", "n8n", "Zapier Logic"]
    },
    {
      id: "crm-dev",
      title: "CRM Ecosystem Development",
      subtitle: "Managing the Customer Lifecycle",
      icon: "users",
      description: "A CRM is more than a contact list; it's an automation engine. I develop custom implementations for Zendesk, HubSpot, and Monday.com. I write custom Apps Script and install webhooks to ensure that when a lead changes status, the entire marketing ecosystem knows about it instantly.",
      tools: ["Zendesk API", "Monday.com Apps", "HubSpot CRM", "Salesforce Integration", "Liquid Syntax", "Webhook Orchestration"]
    },
    {
      id: "full-stack",
      title: "Full Stack Development",
      subtitle: "When Off-the-Shelf isn't Enough",
      icon: "layers",
      description: "When low-code hits its limits, I dive into the code. I build custom frontends using React and TypeScript, backed by Node.js or Python FastAPI services. I focus on performance, clean state management, and responsive design to deliver bespoke client portals and data collection applications.",
      tools: ["React.js", "TypeScript", "Node.js", "Tailwind CSS", "Next.js", "RESTful APIs", "GraphQL"]
    },
    {
      id: "aws-infra",
      title: "AWS Infrastructure",
      subtitle: "The Backbone of the Internet",
      icon: "server",
      description: "While I love GCP, I am fluent in AWS. I deploy auto-scaling EC2 instances for heavy compute tasks, manage S3 buckets for data lakes, and utilize Lambda for serverless execution. I understand VPC networking and security groups to keep assets safe.",
      tools: ["AWS Lambda", "EC2", "S3 Storage", "RDS", "API Gateway", "Route53", "CloudWatch"]
    },
    {
      id: "database",
      title: "Database Architecture",
      subtitle: "Structured & NoSQL Data Modeling",
      icon: "storage",
      description: "Choosing the right database is critical. I design normalized schemas in PostgreSQL for transactional integrity and utilize Firestore/MongoDB for flexible, document-based requirements. I optimize queries for speed and cost, ensuring that dashboards load instantly even with millions of records.",
      tools: ["PostgreSQL", "Google Firestore", "Redis", "BigQuery", "SQL Optimization", "NoSQL Modeling"]
    }
  ]
};