import { ScrollTimeline } from "../lightswind/scroll-timeline";
import { Briefcase, Award, Layers, Globe } from "lucide-react";

export const CareerTimeline = () => {
  const careerEvents = [
    {
      year: "2023 – 2025",
      title: "Senior Software Engineer",
      subtitle: "Samskriti Business Solutions, Hyderabad",
      description:
        "Developed and maintained the Ford Schedule Maintenance Tool, an advanced web application for vehicle diagnostics and maintenance. Designed and implemented a scalable front-end using Angular and built optimized Web APIs using .NET. Ensured high performance through efficient code optimization and worked closely with cross-functional teams following Agile methodologies.",
      icon: <Briefcase className="h-4 w-4 mr-2 text-emerald-500" />,
    },
    {
      year: "2022 – 2023",
      title: "Software Developer",
      subtitle: "Law In Order, Hyderabad",
      description:
        "Designed and implemented a microservices architecture using ASP.NET Core with Angular as the front-end framework. Collected and translated user requirements into project designs and implementation plans. Created proofs of concept for innovative solutions and implemented security features for enterprise-grade applications.",
      icon: <Layers className="h-4 w-4 mr-2 text-amber-500" />,
    },
    {
      year: "2021 – 2022",
      title: "Dot Net Developer",
      subtitle: "LifeX Info Tech Private Limited, Hyderabad",
      description:
        "Developed a dynamic social commerce platform combining e-commerce, chat functionality, and social networking powered by Angular and RESTful APIs. Implemented Socket.IO for real-time instant chat and notifications. Built responsive UI components following best practices and improved user experience through thoughtful design.",
      icon: <Globe className="h-4 w-4 mr-2 text-emerald-500" />,
    },
    {
      year: "2019 – 2021",
      title: "Dot Net Developer",
      subtitle: "COA Network, Hyderabad",
      description:
        "Worked on projects related to Angular, MVC, and Web APIs. Participated in highly complex projects with customers, managers, and end users. Researched and integrated design strategies with development schedules and user expectations. Coordinated with development and testing teams to ensure quality deliverables.",
      icon: <Award className="h-4 w-4 mr-2 text-amber-500" />,
    },
  ];

  return (
    <div id="career">
      <ScrollTimeline
        events={careerEvents}
        title="Career Journey"
        subtitle="An evolving path of leadership, innovation, and impact"
        animationOrder="staggered"
        cardAlignment="alternating"
        cardVariant="elevated"
        parallaxIntensity={0.15}
        revealAnimation="fade"
        progressIndicator={true}
        lineColor="bg-emerald-500/20"
        activeColor="bg-emerald-500"
        progressLineWidth={3}
        progressLineCap="round"
      />
    </div>
  );
};
