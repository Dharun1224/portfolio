import emailjs from "@emailjs/browser";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaPaperPlane,
} from "react-icons/fa";

export default function Contact() {
  const form = useRef();

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const sendEmail = (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus({ type: "", message: "" });

    emailjs
      .sendForm(
        "service_10v6vk5",
        "template_ulaqjs8",
        form.current,
        "B8f777dfYgmAcKM8G" // Replace with your EmailJS Public Key
      )
      .then(() => {
        setLoading(false);

        setStatus({
          type: "success",
          message: "✅ Message sent successfully! I'll get back to you soon.",
        });

        form.current.reset();
      })
      .catch((error) => {
        console.error(error);

        setLoading(false);

        setStatus({
          type: "error",
          message: "❌ Failed to send message. Please try again.",
        });
      });
  };

  return (
    <section
      id="contact"
      className="py-32 px-6 bg-[#050816]"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="uppercase tracking-[5px] text-cyan-400"
        >
          Contact
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="text-5xl font-black text-white mt-4"
        >
          Let's Build Something Amazing
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="text-gray-400 mt-6 max-w-3xl leading-8"
        >
          I'm always open to discussing internships, full-time
          opportunities, freelance work, or exciting AI and Full Stack
          projects. Feel free to reach out!
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-12 mt-20">

          {/* Contact Info */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl p-10"
          >
            <h3 className="text-3xl font-bold text-white mb-10">
              Get In Touch
            </h3>

            <div className="space-y-8">

              <a
                href="mailto:dharundharun117@gmail.com"
                className="flex items-center gap-5 hover:text-cyan-400 transition"
              >
                <FaEnvelope className="text-3xl text-cyan-400" />

                <div>
                  <h4 className="text-white font-semibold">Email</h4>

                  <p className="text-gray-400">
                    dharundharun117@gmail.com
                  </p>
                </div>
              </a>

              <a
                href="https://github.com/Dharun1224"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-5 hover:text-cyan-400 transition"
              >
                <FaGithub className="text-3xl text-cyan-400" />

                <div>
                  <h4 className="text-white font-semibold">GitHub</h4>

                  <p className="text-gray-400">
                    github.com/Dharun1224
                  </p>
                </div>
              </a>

              <a
                href="https://linkedin.com/in/dharunraj12"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-5 hover:text-cyan-400 transition"
              >
                <FaLinkedin className="text-3xl text-cyan-400" />

                <div>
                  <h4 className="text-white font-semibold">LinkedIn</h4>

                  <p className="text-gray-400">
                    linkedin.com/in/dharunraj12
                  </p>
                </div>
              </a>

            </div>
          </motion.div>

          {/* Contact Form */}

          <motion.form
            ref={form}
            onSubmit={sendEmail}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl p-10 space-y-6"
          >

            <input
              type="text"
              name="user_name"
              placeholder="Your Name"
              required
              className="w-full bg-[#0f172a] border border-white/10 rounded-xl px-5 py-4 text-white outline-none focus:border-cyan-400"
            />

            <input
              type="email"
              name="user_email"
              placeholder="Your Email"
              required
              className="w-full bg-[#0f172a] border border-white/10 rounded-xl px-5 py-4 text-white outline-none focus:border-cyan-400"
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              required
              className="w-full bg-[#0f172a] border border-white/10 rounded-xl px-5 py-4 text-white outline-none focus:border-cyan-400"
            />

            <textarea
              rows="6"
              name="message"
              placeholder="Your Message..."
              required
              className="w-full bg-[#0f172a] border border-white/10 rounded-xl px-5 py-4 text-white outline-none focus:border-cyan-400 resize-none"
            />

            {status.message && (
              <div
                className={`text-sm ${
                  status.type === "success"
                    ? "text-green-400"
                    : "text-red-400"
                }`}
              >
                {status.message}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center gap-3 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white px-8 py-4 rounded-xl hover:scale-105 transition duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <FaPaperPlane />

              {loading ? "Sending..." : "Send Message"}
            </button>

          </motion.form>

        </div>

      </div>
    </section>
  );
}