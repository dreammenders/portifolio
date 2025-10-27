"use client";

import { useState } from "react";
import { DragOrderList } from "../lightswind/DragOrderList";
import { motion } from "framer-motion";

export const ProjectsSection = () => {
  const [projects] = useState([
    {
      id: 1,
      title: "Ford Schedule Maintenance Tool",
      subtitle:
        "Web-based application for vehicle diagnostics and maintenance scheduling. Built with Angular frontend and .NET Web APIs, serving service centers to manage maintenance records and track vehicle servicing.",
      date: "2024",
      link: "https://example.com/ford-maintenance",
      image: "/mypic.png",
    },
    {
      id: 2,
      title: "Law In Order - Coding Module",
      subtitle:
        "Enterprise-grade microservices architecture using ASP.NET Core with Angular frontend. Designed for legal document and digital solutions with advanced security and scalability features.",
      date: "2023",
      link: "https://law-in-order.example.com",
      image: "/mypic.png",
    },
    {
      id: 3,
      title: "LifeX Social Commerce Platform",
      subtitle:
        "Dynamic platform combining e-commerce, chat functionality, and social networking. Implemented with Angular, Socket.IO for real-time chat, and RESTful APIs (C# ASP.NET). Available at lifexapp.com.",
      date: "2022",
      link: "https://lifexapp.com",
      image: "/mypic.png",
    },
    {
      id: 4,
      title: "iTelecenter Virtual Phone System",
      subtitle:
        "Hosted Virtual Phone System with call forwarding and voicemail. Built with C# ASP.NET 4.5, JavaScript, and SQL. Features toll-free numbers, local numbers, and professional business-class communication.",
      date: "2021",
      link: "https://www.itelecenter.com",
      image: "/mypic.png",
    },
  ]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ when: "beforeChildren", staggerChildren: 0.1 }}
    >
      <section className="max-w-7xl mx-auto px-6 py-12">
        <motion.h2
          className="text-3xl font-bold text-foreground mb-8 text-center"
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          Projects
        </motion.h2>
        <DragOrderList items={projects} />
      </section>
    </motion.div>
  );
};
