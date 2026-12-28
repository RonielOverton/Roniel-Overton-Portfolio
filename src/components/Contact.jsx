import React, { useState } from "react";
import { AiOutlineMail } from "react-icons/ai";
import { BsFillPersonLinesFill } from "react-icons/bs";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { HiOutlineChevronDoubleUp } from "react-icons/hi";
import Link from "next/link";

const Contact = () => {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) {
        const { error } = await res.json().catch(() => ({}));
        throw new Error(error);
      }
      form.reset();
      setStatus("sent");
    } catch (err) {
      setError(err.message || "Your message could not be sent.");
      setStatus("error");
    }
  };

  return (
    <div id="contact" className=" w-full lg:h-screen">
      <div className=" max-w-[1240px] m-auto py-14 w-full text-center">
        <p className=" text-xl tracking-widest uppercase text-[#5651e5]">
          Contact
        </p>
        <h2 className=" py-2">Get In Touch</h2>

        <div className=" grid lg:grid-cols-5 gap-8">
          {/* left */}

          <div className=" col-span-3 lg:col-span-2 w-full h-full shadow-xl shadow-gray-400 rounded-xl p-4">
            <div className=" lg:p-4 h-full">
              <div>
                <img
                  className="rounded-xl hover:scale-105 ease-in duration-300"
                  src="https://plus.unsplash.com/premium_photo-1696942353136-c3735fadc15a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8YmxhY2slMjAlMjBvbiUyMGNvbXB1dGVyfGVufDB8fDB8fHww"
                  alt="/"
                />
              </div>
              <div>
                <h2 className=" py-2">Roniel Overton</h2>
                <p>FullStack Developer</p>
                <p className="py-4">
                  I am available for freelance or fulltime positions. Contact me
                  and lets talk
                </p>
              </div>
              <div>
                <p className="uppercase pt-8">Connect With Me</p>
                <div className="flex items-center justify-between py-4">
                  <a
                    href="https://www.linkedin.com/in/roniel-overton/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                  >
                    <div className="rounded-full shadow-lg shadow-gray-400 p-4 cursor-pointer hover:scale-110 ease-in duration-300">
                      <FaLinkedinIn />
                    </div>
                  </a>
                  <a
                    href="https://github.com/RonielOverton"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                  >
                    <div className="rounded-full shadow-lg shadow-gray-400 p-4 cursor-pointer hover:scale-110 ease-in duration-300">
                      <FaGithub />
                    </div>
                  </a>
                  <a
                    href="mailto:ronielo86@gmail.com"
                    aria-label="Email"
                  >
                    <div className="rounded-full shadow-lg shadow-gray-400 p-4 cursor-pointer hover:scale-110 ease-in duration-300">
                      <AiOutlineMail />
                    </div>
                  </a>
                  {/* <div className="rounded-full shadow-lg shadow-gray-400 p-4 cursor-pointer hover:scale-110 ease-in duration-300">
                    <BsFillPersonLinesFill />
                  </div> */}
                </div>
              </div>
            </div>
          </div>

          {/* right */}
          <div className=" col-span-3 w-full h-auto shadow-xl shadow-gray-400 rounded-xl lg:p-4">
            <div className="p-4">
              <form onSubmit={handleSubmit}>
                <div className=" grid md:grid-cols-2 gap-4 w-full py-2">
                  <div className=" flex flex-col">
                    <label htmlFor="name" className=" uppercase text-sm py-2">Name</label>
                    <input
                      id="name"
                      name="name"
                      className=" border-2 rounded-lg p-3 flex border-gray-300"
                      type="text"
                      maxLength={100}
                      required
                    />
                  </div>
                  <div className=" flex flex-col">
                    <label htmlFor="phone" className=" uppercase text-sm py-2">
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      className=" border-2 rounded-lg p-3 flex border-gray-300"
                      type="tel"
                      maxLength={40}
                    />
                  </div>
                </div>
                <div className=" flex flex-col py-2">
                  <label htmlFor="email" className=" uppercase text-sm py-2">Email</label>
                  <input
                    id="email"
                    name="email"
                    className=" border-2 rounded-lg p-3 flex border-gray-300"
                    type="email"
                    maxLength={200}
                    required
                  />
                </div>
                <div className=" flex flex-col py-2">
                  <label htmlFor="subject" className=" uppercase text-sm py-2">Subject</label>
                  <input
                    id="subject"
                    name="subject"
                    className=" border-2 rounded-lg p-3 flex border-gray-300"
                    type="text"
                    maxLength={150}
                  />
                </div>
                <div className=" flex flex-col py-2">
                  <label htmlFor="message" className=" uppercase text-sm py-2">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    className=" border-2 rounded-lg p-3 border-gray-300"
                    maxLength={5000}
                    required
                    rows="10"
                  ></textarea>
                </div>
                {/* Hidden from people; bots that fill it in are ignored */}
                <input
                  className="hidden"
                  type="text"
                  name="leave_blank"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />
                <button
                  disabled={status === "sending"}
                  className=" w-full p-4 text-gray-100 mt-4 disabled:opacity-60"
                >
                  {status === "sending" ? "Sending..." : "Send Message"}
                </button>
                <div role="status" className="pt-4">
                  {status === "sent" && (
                    <p className="text-green-700">
                      Thanks! Your message was sent.
                    </p>
                  )}
                  {status === "error" && (
                    <p className="text-red-700">
                      {error} You can also email me at{" "}
                      <a className="underline" href="mailto:ronielo86@gmail.com">
                        ronielo86@gmail.com
                      </a>
                      .
                    </p>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
        <div className=" flex justify-center py-12">
          <Link href="/">
            <div className="rounded-full shadow-lg shadow-gray-400 p-6 cursor-pointer hover:scale-110 ease-in duration-300">
              <HiOutlineChevronDoubleUp className=" text-[#5651e5]" size={30} />
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Contact;
