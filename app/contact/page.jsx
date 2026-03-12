"use client";

import { useState } from "react";
import Image from "next/image";
import FadeUp from "@/components/FadeUp";
import BookingCTA from "@/components/BookingCTA";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Us",
    lines: ["123 Education Lane, Sector 15", "New Delhi - 110001"],
  },
  {
    icon: Phone,
    title: "Call Us",
    lines: ["+91 99999 99999", "+91 88888 88888"],
  },
  {
    icon: Mail,
    title: "Email Us",
    lines: ["info@edupeak.in", "admissions@edupeak.in"],
  },
  {
    icon: Clock,
    title: "Office Hours",
    lines: ["Mon - Sat: 8:00 AM - 8:00 PM", "Sunday: 10:00 AM - 2:00 PM"],
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    course: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="w-full">

      {/* Page Header */}
      <section className="bg-[#0f2a5e] py-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1600&q=80"
            alt="Contact"
            fill
            className="object-cover opacity-10"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeUp>
            <Badge className="bg-amber-400 text-[#0f2a5e] font-semibold mb-4 px-3 py-1">
              Get In Touch
            </Badge>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mt-3 mb-4">
              Contact Us
            </h1>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Have questions? We'd love to hear from you. Reach out and our team will get back to you within 24 hours.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, i) => (
              <FadeUp key={info.title} delay={i * 0.1}>
                <Card className="p-6 text-center hover:shadow-lg transition-shadow duration-300 group">
                  <CardContent className="p-0">
                    <div className="w-14 h-14 bg-amber-50 group-hover:bg-amber-400 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-colors duration-300">
                      <info.icon size={24} className="text-amber-500 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <h3 className="text-[#0f2a5e] font-bold mb-2">{info.title}</h3>
                    {info.lines.map((line) => (
                      <p key={line} className="text-slate-500 text-sm">{line}</p>
                    ))}
                  </CardContent>
                </Card>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Form + Map */}
      <section className="py-10 pb-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

            {/* Form */}
            <FadeUp>
              <Card className="shadow-md">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold text-[#0f2a5e] mb-2">
                    Send Us a Message
                  </h2>
                  <p className="text-slate-500 text-sm mb-6">
                    Fill in the form and we'll get back to you shortly.
                  </p>

                  {submitted ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Send size={28} className="text-green-600" />
                      </div>
                      <h3 className="text-[#0f2a5e] font-bold text-xl mb-2">Message Sent!</h3>
                      <p className="text-slate-500 text-sm">
                        Thank you for reaching out. Our team will contact you within 24 hours.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label className="text-sm font-medium text-slate-700">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Your full name"
                            className="border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                          />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label className="text-sm font-medium text-slate-700">
                            Phone Number *
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            required
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="+91 XXXXX XXXXX"
                            className="border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-slate-700">
                          Email Address
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="your@email.com"
                          className="border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-slate-700">
                          Course Interested In
                        </label>
                        <select
                          name="course"
                          value={formData.course}
                          onChange={handleChange}
                          className="border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent text-slate-600"
                        >
                          <option value="">Select a course</option>
                          <option>JEE Main & Advanced</option>
                          <option>NEET Preparation</option>
                          <option>Class 9 & 10 Foundation</option>
                          <option>Olympiad Training</option>
                          <option>Board Exam Excellence</option>
                          <option>Crash Course</option>
                        </select>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-slate-700">
                          Message
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          rows={4}
                          placeholder="Tell us about your requirements..."
                          className="border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent resize-none"
                        />
                      </div>

                      <Button
                        type="submit"
                        className="bg-[#0f2a5e] hover:bg-[#1a3d7c] text-white font-semibold py-3 rounded-lg transition-colors duration-300 flex items-center justify-center gap-2"
                      >
                        <Send size={16} />
                        Send Message
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </FadeUp>

            {/* Map + WhatsApp */}
            <FadeUp delay={0.2}>
              <div className="flex flex-col gap-6">

                {/* Map */}
                <div className="rounded-2xl overflow-hidden shadow-md h-80">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.0!2d77.2090!3d28.6139!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM2JzUwLjAiTiA3N8KwMTInMzIuNCJF!5e0!3m2!1sen!2sin!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>

                {/* WhatsApp CTA */}
                <Card className="bg-green-50 border-green-200 shadow-md">
                  <CardContent className="p-6 flex items-center gap-4">
                    <div className="w-14 h-14 bg-green-500 rounded-2xl flex items-center justify-center shrink-0">
                      <MessageCircle size={28} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-[#0f2a5e] font-bold mb-1">
                        Chat on WhatsApp
                      </h3>
                      <p className="text-slate-500 text-sm mb-3">
                        Get instant answers from our academic counselors.
                      </p>
                      <a
                        href="https://wa.me/919999999999"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Button className="bg-green-500 hover:bg-green-600 text-white text-sm font-semibold rounded-full px-5 flex items-center gap-2">
                          <MessageCircle size={16} />
                          Start WhatsApp Chat
                        </Button>
                      </a>
                    </div>
                  </CardContent>
                </Card>

                {/* Book Demo */}
                <Card className="bg-[#0f2a5e] border-0 shadow-md">
                  <CardContent className="p-6 text-center">
                    <h3 className="text-white font-bold text-lg mb-2">
                      Ready to Get Started?
                    </h3>
                    <p className="text-slate-300 text-sm mb-4">
                      Book a free demo class and experience EduPeak firsthand.
                    </p>
                    <BookingCTA text="Book Free Demo Class" />
                  </CardContent>
                </Card>

              </div>
            </FadeUp>

          </div>
        </div>
      </section>

    </div>
  );
}