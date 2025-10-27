"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

interface ProjectLink {
  url: string;
  type: "website" | "app";
}

interface Project {
  id: number;
  name: string;
  techStack: string[];
  links?: ProjectLink[];
}

interface TabData {
  label: string;
  key: "working" | "upcoming";
  projects: Project[];
}

export const ActiveProjects = () => {
  const [activeTab, setActiveTab] = useState<"working" | "upcoming">("working");

  const tabsData: TabData[] = [
    {
      label: "Working Projects",
      key: "working",
      projects: [
        {
          id: 2,
          name: "Lee Fine Chem PVT LTD",
          techStack: ["React", "Node.JS", "MySQL", "Responsive Design"],
          links: [
            { url: "https://leefinechemdemo.dreammenders.com", type: "website" },
          ],
        },
        {
          id: 3,
          name: "FarmIndie Enterprises PVT LTD",
          techStack: ["React Native", "Node.JS", "MySQL", "Mobile App"],
          links: [
            { url: "https://play.google.com/store/apps/details?id=com.farmindie.app", type: "app" },
          ],
        },
        {
          id: 4,
          name: "Save the Girl Child",
          techStack: ["React Native", "React", "Node.JS", "MySQL"],
          links: [
            { url: "https://savethegirlchild.info/", type: "website" },
            { url: "https://play.google.com/store/apps/details?id=com.stgc.edu", type: "app" },
          ],
        },
        {
          id: 5,
          name: "K3 Studios",
          techStack: ["React", "Node.JS", "MySQL", "Creative Platform"],
          links: [
            { url: "https://k3artstudios.com/", type: "website" },
          ],
        },
        {
          id: 6,
          name: "Go Clutch PVT LTD",
          techStack: ["React", "Node.JS", "MySQL", "Web Platform"],
          links: [
            { url: "https://www.goclutch.in/", type: "website" },
          ],
        },
        {
          id: 7,
          name: "Adhuri Infra Structure PVT LTD",
          techStack: ["React", "Node.JS", "MySQL", "Infrastructure Management"],
          links: [
            { url: "https://adurigroup.com/", type: "website" },
          ],
        },
      ],
    },
    {
      label: "Upcoming Projects",
      key: "upcoming",
      projects: [
        {
          id: 8,
          name: "Dr. Reddy's",
          techStack: [".NET Core", "Angular", "Microservices", "Healthcare Tech", "Security"],
        },
        {
          id: 9,
          name: "Lee Pharma PVT LTD",
          techStack: ["React", "Node.JS", "Python", "Data Analytics", "Pharma Solutions"],
        },
      ],
    },
  ];

  const currentTabData = tabsData.find((tab) => tab.key === activeTab);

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
          Active Projects
        </motion.h2>

        {/* Tabs */}
        <motion.div
          className="flex justify-center gap-3 mb-10 flex-wrap"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {tabsData.map((tab) => (
            <motion.button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-6 py-2 rounded-lg font-medium transition-all ${
                activeTab === tab.key
                  ? "bg-emerald-600 text-white shadow-lg shadow-emerald-600/50"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {tab.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {currentTabData?.projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-900/50 border border-gray-800 rounded-lg p-6 hover:border-emerald-600/50 transition-colors flex flex-col justify-between"
            >
              <div>
                <motion.h3
                  className="text-xl font-semibold text-white mb-4"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 + 0.1 }}
                >
                  {project.name}
                </motion.h3>

                {/* Tech Stack Tags */}
                <motion.div
                  className="flex flex-wrap gap-2 mb-6"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 + 0.2 }}
                >
                  {project.techStack.map((tech, techIndex) => (
                    <motion.span
                      key={techIndex}
                      className="px-3 py-1 text-sm bg-emerald-900/50 text-emerald-200 rounded-full border border-emerald-700/50"
                      whileHover={{ scale: 1.1, backgroundColor: "rgba(16, 185, 129, 0.7)" }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </motion.div>
              </div>

              {/* Visit Link Buttons */}
              {project.links && project.links.length > 0 && (
                <motion.div className="flex gap-3 flex-wrap">
                  {project.links.map((link, linkIndex) => (
                    <motion.a
                      key={linkIndex}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 transition-colors w-fit"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <span>
                        {link.type === "app" ? "Open App" : "Visit Website"}
                      </span>
                      <ExternalLink size={16} />
                    </motion.a>
                  ))}
                </motion.div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </section>
    </motion.div>
  );
};