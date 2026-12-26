import {
  Rocket,
  Crown,
  Building2,
} from "lucide-react";

const pricing = [
  {
    icon: Rocket,
    title: "Starter",
    price: "Free",
    description: "Perfect for developers getting started.",
    color: "from-cyan-500 to-blue-500",
    popular: false,
    features: [
      "Developer Profile",
      "Project Showcase",
      "Community Feed",
      "Basic Messaging",
      "GitHub Integration",
    ],
  },

  {
    icon: Crown,
    title: "Pro",
    price: "$12",
    description: "Everything needed for professionals.",
    color: "from-fuchsia-500 to-violet-600",
    popular: true,
    features: [
      "Unlimited Projects",
      "Priority Profile",
      "Real-time Collaboration",
      "AI Recommendations",
      "Premium Analytics",
      "Advanced Messaging",
      "Custom Portfolio",
    ],
  },

  {
    icon: Building2,
    title: "Enterprise",
    price: "Custom",
    description: "For teams and organisations.",
    color: "from-orange-500 to-red-500",
    popular: false,
    features: [
      "Unlimited Members",
      "Private Workspace",
      "Team Analytics",
      "Dedicated Support",
      "Custom Branding",
      "API Access",
      "Enterprise Security",
    ],
  },
];

export default pricing;