import React from 'react';
import { motion } from 'framer-motion';

// Animation variants for Framer Motion
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const AboutUsPage = () => {
  return (
    <motion.div
      className="max-w-7xl mx-auto px-4 py-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Title Section */}
      <motion.h1
        className="text-4xl font-bold text-center mb-6 text-gray-800"
        variants={itemVariants}
      >
        About Us
      </motion.h1>
      <motion.p
        className="text-lg text-gray-600 text-center mb-12"
        variants={itemVariants}
      >
        Empowering learners to achieve their goals through innovative education.
      </motion.p>

      {/* Mission Section */}
      <motion.section
        className="mb-12"
        variants={itemVariants}
      >
        <h2 className="text-3xl font-semibold mb-4 text-gray-800">Our Mission</h2>
        <p className="text-gray-700 leading-relaxed mb-6">
          At LMS, our mission is to provide a seamless and engaging learning experience for students, educators, and professionals. We aim to make education accessible, interactive, and effective for everyone.
        </p>
        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300">
          Learn More
        </button>
      </motion.section>

      {/* Team Section */}
      <motion.section
        className="mb-12"
        variants={itemVariants}
      >
        <h2 className="text-3xl font-semibold mb-8 text-center text-gray-800">Meet the Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Team Member 1 */}
          <motion.div
            className="text-center group bg-white rounded-xl shadow-sm border border-blue-200 p-6 hover:shadow-md transition-shadow duration-300"
            variants={itemVariants}
          >
            <span className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
              Team Lead
            </span>
            <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
              Krishna Singh
            </h3>
            <p className="text-gray-600 group-hover:text-blue-500 transition-colors duration-300 mt-1">
              BCA Student (3rd Year)
            </p>
            <p className="text-sm text-gray-500 mt-1">
              Roll No: 2408221790016
            </p>
          </motion.div>

          {/* Team Member 2 */}
          <motion.div
            className="text-center group bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-300"
            variants={itemVariants}
          >
            <span className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700">
              Team Member
            </span>
            <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
              Vansh Chahar
            </h3>
            <p className="text-gray-600 group-hover:text-blue-500 transition-colors duration-300 mt-1">
              BCA Student (3rd Year)
            </p>
            <p className="text-sm text-gray-500 mt-1">
              Roll No: 2408221790027
            </p>
          </motion.div>

          {/* Team Member 3 */}
          <motion.div
            className="text-center group bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-300"
            variants={itemVariants}
          >
            <span className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700">
              Team Member
            </span>
            <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
              Vivek Shrivastava
            </h3>
            <p className="text-gray-600 group-hover:text-blue-500 transition-colors duration-300 mt-1">
              BCA Student (3rd Year)
            </p>
            <p className="text-sm text-gray-500 mt-1">
              Roll No: 2408221790029
            </p>
          </motion.div>

          {/* Team Member 4 */}
          <motion.div
            className="text-center group bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-300"
            variants={itemVariants}
          >
            <span className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700">
              Team Member
            </span>
            <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
              Aditya Kumar Daksh
            </h3>
            <p className="text-gray-600 group-hover:text-blue-500 transition-colors duration-300 mt-1">
              BCA Student (3rd Year)
            </p>
            <p className="text-sm text-gray-500 mt-1">
              Roll No: 2408221790004
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Values Section */}
      <motion.section
        className="mb-12"
        variants={itemVariants}
      >
        <h2 className="text-3xl font-semibold mb-4 text-gray-800">Our Values</h2>
        <ul className="list-disc list-inside text-gray-700 leading-relaxed">
          <li>Innovation: We constantly strive to improve and innovate our platform.</li>
          <li>Accessibility: Education should be available to everyone, everywhere.</li>
          <li>Collaboration: We believe in teamwork and shared success.</li>
          <li>Quality: We are committed to delivering high-quality learning experiences.</li>
        </ul>
      </motion.section>

      {/* Footer */}
      <motion.footer
        className="text-center border-t border-gray-200 pt-8 mt-12"
        variants={itemVariants}
      >
        <p className="text-gray-600">© 2023 LMS. All rights reserved.</p>
      </motion.footer>
    </motion.div>
  );
};

export default AboutUsPage;