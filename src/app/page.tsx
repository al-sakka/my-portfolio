'use client';
import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";


export default function Portfolio() {
  const projects = [
    {
      title: "Qt Factory - [Scythe Studio]",
      links: [
        { label: "Github Repo", url: "https://github.com/qt-learning/Qt-Factory" },
      ],
      desc: [
        "Developed a Qt-based C++ desktop application simulating an IIoT factory for the Qt’athon competition, ranked in the top 10 worldwide.",
        "Integrated sensors, MQTT-based communication, and client-server architecture to simulate industrial automation.",
      ],
    },
    {
      title: "Translate And Learn App - [Build with Gemini Competition]",
      links: [
        { label: "Google Dev", url: "https://ai.google.dev/competition/projects/translate-and-learn?hl=en" },
        { label: "Github Repo", url: "https://github.com/al-sakka/translateAndLearnApp" },
      ],
      desc: [
        "Real-time translation and personalized vocabulary lists using Gemini API.",
        "Interactive quizzes, progress tracking, and conversational AI with Gemini for immersive learning.",
      ],
    },
    {
      title: "Generative AI-Powered AR App",
      links: [
        { label: "Github Repo", url: "https://github.com/al-sakka/Gen-AI-Powered-AR-App" },
      ],
      desc: [
        "Developed an augmented reality app generating 3D AR models from text prompts using Generative AI.",
      ],
    },
    {
      title: "Spicy",
      links: [
        { label: "Github Repo", url: "https://github.com/al-sakka/Spicy" },
      ],
      desc: [
        "Flutter & Dart mobile app for brain tumor detection using TensorFlow/TFLite.",
        "Awarded 4th place at the 10th Engineering Research Day, Cairo University.",
      ],
    },
    {
      title: "Social Media App",
      links: [
        { label: "Github Repo", url: "https://github.com/al-sakka/Flutter_Social_App" },
      ],
      desc: [
        "Instagram-style app built with Flutter, Firebase, BLoC, and SQLite.",
      ],
    },
    {
      title: "Shopping Platform",
      links: [
        { label: "Github Repo", url: "https://github.com/al-sakka/Flutter_shop_app" },
      ],
      desc: [
        "Amazon-style cross-platform app using Flutter & Dart with Firebase backend and SQLite offline storage.",
      ],
    },
    {
      title: "Advanced Tic Tac Toe",
      links: [
        { label: "Github Repo", url: "https://github.com/al-sakka/Advanced_Tic_Tac_Toe" },
      ],
      desc: [
        "Qt C++ game with multiplayer, AI (minimax), and QtSql-based user registration.",
      ],
    },
    {
      title: "Linux Shell and Utilities",
      links: [
        { label: "Github Repo", url: "https://github.com/al-sakka/Linux_Utilities" },
      ],
      desc: [
        "Linux shell clone in C, built across iterations (Femto, Pico, Nano, Micro) to simulate real-world utilities.",
      ],
    },
    {
      title: "Locker Security System",
      links: [
        { label: "Github Repo", url: "https://github.com/al-sakka/Locker-Security-System" },
      ],
      desc: [
        "Smart door system with password authentication and EEPROM-based credential storage.",
      ],
    },
    {
      title: "Car Parking Sensor",
      links: [
        { label: "Github Repo", url: "https://github.com/al-sakka/Car-Parking-Sensor" },
      ],
      desc: [
        "ATmega32-based ultrasonic parking sensor with LCD, LEDs, and buzzer feedback.",
      ],
    },
    {
      title: "Smart Home Automation",
      links: [
        { label: "Github Repo", url: "https://github.com/al-sakka/Smart-Home-Automation" },
      ],
      desc: [
        "ATmega32 smart home system with temperature, LDR, and flame sensors, plus motor control.",
      ],
    },
    {
      title: "Stopwatch - ATmega32",
      links: [
        { label: "Github Repo", url: "https://github.com/al-sakka/Stopwatch-Atmega32" },
      ],
      desc: [
        "Dual-mode stopwatch (increment/countdown) using ATmega32 and seven-segment display.",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-black to-gray-900 text-gray-200 font-sans">
      <section className="flex flex-col items-center text-center pt-20 pb-10">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold text-cyan-400 mb-4"
        >
          Abdallah El-Sakka
        </motion.h1>
        <p className="text-lg text-gray-400 max-w-2xl">
          Electronics & Computer Engineer specializing in AI, Embedded Systems, IoT, and Flutter.
          Passionate about integrating intelligent systems into real-world applications.
        </p>
        <div className="flex gap-6 mt-6">
          <a href="https://github.com/al-sakka" target="_blank" rel="noopener noreferrer"><FaGithub className="text-2xl hover:text-cyan-400" /></a>
          <a href="https://linkedin.com/in/abdallah-el-sakka" target="_blank" rel="noopener noreferrer"><FaLinkedin className="text-2xl hover:text-cyan-400" /></a>
          <a href="mailto:sakka.bt@gmail.com"><FaEnvelope className="text-2xl hover:text-cyan-400" /></a>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl font-semibold mb-8 text-cyan-300 border-b border-gray-700 pb-2">
          Projects
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-800/50 border border-gray-700 rounded-2xl p-5 hover:border-cyan-400 transition"
            >
              <h3 className="text-xl font-bold text-cyan-300 mb-2">{p.title}</h3>
              <ul className="list-disc ml-5 mb-3 text-sm text-gray-300">
                {p.desc.map((d, j) => <li key={j}>{d}</li>)}
              </ul>
              <div className="flex flex-wrap gap-3">
                {p.links.map((l, k) => (
                  <a
                    key={k}
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm px-3 py-1 border border-cyan-400 rounded-full hover:bg-cyan-400 hover:text-black transition"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <footer className="text-center text-gray-500 mt-20 pb-6 text-sm">
        © 2025 Abdallah El-Sakka
      </footer>
    </div>
  );
}
