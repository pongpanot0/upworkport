export type Project = {
  id: string;
  title: string;
  description: string;
  features: string[];
  tech: string[];
  accent: "blue" | "gold" | "navy";
};

export const projects: Project[] = [
  {
    id: "business-ops-saas",
    title: "Business Operations SaaS Platform",
    description:
      "A multi-tenant ERP-style platform for managing orders, customers, inventory, and business operations.",
    features: [
      "Multi Tenant Architecture",
      "Role Based Access Control",
      "Order Management",
      "CRM",
      "Inventory",
      "Real-time Dashboard",
    ],
    tech: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "Socket.io"],
    accent: "blue",
  },
  {
    id: "ai-customer-support",
    title: "AI Customer Support Platform",
    description:
      "AI-powered customer communication system with knowledge base, RAG, and chatbot integration.",
    features: [
      "AI Assistant",
      "LINE Integration",
      "Knowledge Base",
      "Customer Management",
    ],
    tech: ["NestJS", "Vector Database", "LLM API", "Next.js"],
    accent: "gold",
  },
  {
    id: "erp-integration",
    title: "ERP Integration Platform",
    description:
      "Business integration platform connecting orders, inventory, and external systems.",
    features: ["API Integration", "Webhooks", "Data Synchronization"],
    tech: ["NestJS", "PostgreSQL", "REST API", "Message Queues"],
    accent: "navy",
  },
];
