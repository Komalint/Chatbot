// ============================================
// CHATBOT CONFIGURATION
// Companies can easily edit this file to customize the chatbot
// ============================================

export interface QAPair {
  id: string;
  question: string;
  answer: string;
  keywords: string[];
  category?: string;
}

export interface ChatbotConfig {
  // Bot identity
  botName: string;
  botAvatar: string; // emoji or URL
  welcomeMessage: string;
  
  // Appearance
  primaryColor?: string;
  
  // Behavior
  typingDelay: number; // ms to simulate typing
  noMatchResponse: string;
  
  // Predefined questions to show as suggestions
  suggestedQuestions: string[];
}

// ============================================
// EDIT THIS CONFIGURATION
// ============================================
export const chatbotConfig: ChatbotConfig = {
  botName: "Helper",
  botAvatar: "🤖",
  welcomeMessage: "Hi there! 👋 I'm here to help answer your questions. Choose a topic below or type your own question!",
  typingDelay: 800,
  noMatchResponse: "I'm not sure about that one. Let me suggest some topics I can help with, or you can try rephrasing your question!",
  suggestedQuestions: [
    "How do I get started?",
    "What are the pricing plans?",
    "How can I contact support?",
    "What features are included?",
    "Is there a free trial?",
  ],
};

// ============================================
// EDIT YOUR Q&A DATA HERE
// Add, remove, or modify questions and answers
// ============================================
export const qaData: QAPair[] = [
  {
    id: "1",
    question: "How do I get started?",
    answer: "Getting started is easy! Simply sign up for an account, complete the quick onboarding wizard, and you'll be up and running in minutes. We also have a comprehensive getting started guide in our documentation.",
    keywords: ["start", "begin", "setup", "onboard", "new", "account", "sign up"],
    category: "Getting Started",
  },
  {
    id: "2",
    question: "What are the pricing plans?",
    answer: "We offer three plans: **Starter** (free), **Pro** ($29/month), and **Enterprise** (custom pricing). All plans include core features, with Pro and Enterprise offering advanced analytics, priority support, and team collaboration tools.",
    keywords: ["price", "pricing", "cost", "plan", "subscription", "pay", "money", "free", "pro", "enterprise"],
    category: "Pricing",
  },
  {
    id: "3",
    question: "How can I contact support?",
    answer: "You can reach our support team through:\n• **Email**: support@example.com\n• **Live Chat**: Available Mon-Fri, 9am-6pm EST\n• **Help Center**: docs.example.com\n\nPro and Enterprise customers get priority 24/7 support.",
    keywords: ["support", "help", "contact", "email", "chat", "assistance", "problem", "issue"],
    category: "Support",
  },
  {
    id: "4",
    question: "What features are included?",
    answer: "Our platform includes:\n• Dashboard analytics\n• Real-time notifications\n• Team collaboration tools\n• API integrations\n• Custom reporting\n• Mobile app access\n• Data export\n\nCheck our features page for a detailed comparison by plan.",
    keywords: ["feature", "include", "offer", "capability", "function", "tool", "what can"],
    category: "Features",
  },
  {
    id: "5",
    question: "Is there a free trial?",
    answer: "Yes! We offer a 14-day free trial of our Pro plan with no credit card required. You'll get full access to all Pro features. After the trial, you can choose to upgrade or continue with our free Starter plan.",
    keywords: ["trial", "free", "try", "test", "demo", "sample"],
    category: "Pricing",
  },
  {
    id: "6",
    question: "How do I reset my password?",
    answer: "To reset your password:\n1. Click 'Forgot Password' on the login page\n2. Enter your email address\n3. Check your inbox for the reset link\n4. Create a new password\n\nThe link expires in 24 hours for security.",
    keywords: ["password", "reset", "forgot", "login", "access", "credential"],
    category: "Account",
  },
  {
    id: "7",
    question: "Can I cancel anytime?",
    answer: "Absolutely! There are no long-term contracts. You can cancel your subscription at any time from your account settings. You'll continue to have access until the end of your billing period.",
    keywords: ["cancel", "stop", "end", "subscription", "refund", "terminate"],
    category: "Billing",
  },
  {
    id: "8",
    question: "Do you offer integrations?",
    answer: "Yes! We integrate with 50+ popular tools including:\n• Slack, Microsoft Teams\n• Salesforce, HubSpot\n• Zapier, Make\n• Google Workspace\n• And many more!\n\nCheck our integrations page or contact us for custom integrations.",
    keywords: ["integration", "connect", "api", "slack", "zapier", "sync", "third-party"],
    category: "Features",
  },
  {
    id: "9",
    question: "Is my data secure?",
    answer: "Security is our top priority. We use:\n• 256-bit SSL encryption\n• SOC 2 Type II certified\n• GDPR compliant\n• Regular security audits\n• Data backup & recovery\n\nYour data is stored in secure, geo-redundant data centers.",
    keywords: ["secure", "security", "safe", "privacy", "data", "protect", "encryption", "gdpr"],
    category: "Security",
  },
  {
    id: "10",
    question: "How do I upgrade my plan?",
    answer: "Upgrading is simple:\n1. Go to Account Settings → Billing\n2. Click 'Change Plan'\n3. Select your new plan\n4. Confirm payment\n\nUpgrades take effect immediately, and you'll be prorated for the current billing cycle.",
    keywords: ["upgrade", "plan", "change", "billing", "pro", "enterprise"],
    category: "Billing",
  },
];
