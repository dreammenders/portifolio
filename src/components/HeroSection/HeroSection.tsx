import { Badge } from "../lightswind/badge";
import { motion } from "framer-motion";
import { Mail, Phone, Linkedin } from "lucide-react";

export const HeroSection = () => {
  return (
    <motion.div
      id="hero"
      className="text-foreground bg-transparent flex flex-col md:flex-row 
      items-center justify-center max-w-7xl mx-auto w-full"
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: {
          // acts like staggerChildren / delayChildren
          delayChildren: 0.3,
          staggerChildren: 0.2,
        },
      }}
    >
      {/* Left Section */}
      <motion.div
        className="flex-1 space-y-4 p-6 text-left md:text-left"
        initial={false} // so it inherits parent animation
      >
        <motion.h1
          className="text-4xl font-bold"
          initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
          animate={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            transition: { duration: 0.8, ease: "easeOut" },
          }}
        >
          Ravi Kiran Arnepalli
          <motion.span
            className="text-sm text-emerald-500 font-semibold block"
            initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
            animate={{
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              transition: { duration: 0.8, ease: "easeOut" },
            }}
          >
            Vijayawada, India
          </motion.span>
        </motion.h1>

        <motion.h2
          className="text-xl text-muted-foreground mt-1"
          initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
          animate={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            transition: { duration: 0.8, ease: "easeOut" },
          }}
        >
          Senior Software Engineer & Full-Stack Developer
        </motion.h2>

        <motion.p
          className="mt-4 text-xs text-muted-foreground"
          initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
          animate={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            transition: { duration: 0.8, ease: "easeOut" },
          }}
        >
          I transform complex business challenges into elegant, scalable software solutions. 
          With 6+ years of hands-on expertise in full-stack development, microservices 
          architecture, and cloud-native technologies, I deliver high-performance applications 
          that drive measurable business impact. Specialized in architecting enterprise systems 
          using .NET, React, and Angular, with proven expertise in leading cross-functional 
          teams to deliver production-grade solutions that scale.
        </motion.p>

        <motion.div
          className="flex flex-wrap justify-center md:justify-start gap-2"
          initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
          animate={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            transition: { duration: 0.8, ease: "easeOut" },
          }}
        >
          <Badge className="text-xs bg-emerald-600">Enterprise Architecture</Badge>
          <Badge className="text-xs bg-amber-600">Scalable Solutions</Badge>
          <Badge className="text-xs bg-emerald-600">Tech Leadership</Badge>
        </motion.div>

        {/* Contact Information */}
        <motion.div
          className="flex flex-wrap justify-center md:justify-start gap-4 mt-6 pt-4 border-t border-gray-700"
          initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
          animate={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            transition: { duration: 0.8, ease: "easeOut", delay: 0.2 },
          }}
        >
          {/* Phone */}
          <motion.a
            href="tel:+919013746666"
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Phone size={16} className="text-emerald-500" />
            <span className="text-xs font-medium">+91 9014746666</span>
          </motion.a>

          {/* Email */}
          <motion.a
            href="mailto:ravikiranarnepalli@gmail.com"
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Mail size={16} className="text-emerald-500" />
            <span className="text-xs font-medium">Email</span>
          </motion.a>

          {/* LinkedIn */}
          <motion.a
            href="https://www.linkedin.com/in/ravikiran-arnepalli"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Linkedin size={16} className="text-emerald-500" />
            <span className="text-xs font-medium">LinkedIn</span>
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Right Section */}
      <motion.div
        className="flex-1 flex justify-center p-6"
        initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
        animate={{
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
        }}
        transition={{ delay: 0.5, duration: 1.2, ease: "easeOut" }}
      >
        <div className="w-64 h-64 rounded-full overflow-hidden shadow-lg">
          <img
            src="/mypic.png"
            alt="Ravi Kiran Arnepalli - Senior Software Engineer & Full-Stack Developer"
            title="Ravi Kiran Arnepalli"
            className="w-full h-full object-cover"
            loading="eager"
          />
        </div>
      </motion.div>
    </motion.div>
  );
};
