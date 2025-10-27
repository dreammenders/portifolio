import { Separator } from "../lightswind/separator";
import { motion } from "framer-motion";

export const AboutSection = () => {
  return (
    <motion.div
      id="about"
      className="text-foreground max-w-7xl mx-auto w-full px-6 py-12 space-y-4"
      initial={{ opacity: 0, y: 50, filter: "blur(5px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 1.8, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <h2 className="text-3xl font-bold">About Me</h2>
      <p className="text-muted-foreground text-sm max-w-3xl">
        <span className="font-semibold text-foreground">Senior Software Engineer & Full-Stack Developer</span>
        <br />
        .NET Developer with 6+ years of hands-on experience in designing, developing, and maintaining software applications. Specializing in full-stack development with expertise in Angular, React, React Native for mobile applications, microservices architecture, and RESTful API design. Passionate about creating scalable, performant solutions and leveraging emerging technologies like AI, prompt engineering, and vibrant coding practices to solve complex business problems.
      </p>
      <Separator />
    </motion.div>
  );
};
