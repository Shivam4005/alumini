import React from "react";
import { Users, Calendar, MessageSquare, TrendingUp, Shield, Database, Heart, Briefcase } from "lucide-react";
import FeatureCard from "./FeatureCard";
import "../css/Features.css";

const features = [
  {
    icon: Database,
    title: "Centralized Data Management",
    description: "Store and manage all alumni information in one secure, organized platform. Track academic records, career progress, and contact details."
  },
  {
    icon: Users,
    title: "Alumni Directory & Networking",
    description: "Connect graduates across batches and programs. Build meaningful professional relationships and expand your network."
  },
  {
    icon: Calendar,
    title: "Event Management",
    description: "Organize reunions, seminars, and networking events. Send invitations, track RSVPs, and manage event logistics seamlessly."
  },
  {
    icon: Briefcase,
    title: "Career Services & Mentorship",
    description: "Facilitate mentorship programs, job postings, and career guidance. Connect current students with successful alumni."
  },
  {
    icon: MessageSquare,
    title: "Communication Hub",
    description: "Send targeted communications, newsletters, and updates. Keep your alumni community engaged and informed."
  },
  {
    icon: Heart,
    title: "Fundraising & Donations",
    description: "Manage fundraising campaigns and donation tracking. Build stronger institutional relationships and support."
  },
  {
    icon: TrendingUp,
    title: "Analytics & Insights",
    description: "Track engagement metrics, career outcomes, and network growth. Make data-driven decisions for your alumni program."
  },
  {
    icon: Shield,
    title: "Secure & Compliant",
    description: "Enterprise-grade security with role-based access control. GDPR compliant with robust privacy protection."
  }
];

const FeaturesSection: React.FC = () => {
  return (
    <section id="features" className="features-section">
      <div className="features-header">
        <h2>
          Everything You Need to <span className="highlight">Manage Alumni</span>
        </h2>
        <p>
          From data management to networking and events, our comprehensive platform provides all the tools you need to build and maintain strong alumni relationships.
        </p>
      </div>
      <div className="features-grid">
        {features.map((feature, index) => (
          <FeatureCard
            key={index}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
          />
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;
