import Image from "next/image";
import FadeUp from "@/components/FadeUp";
import BookingCTA from "@/components/BookingCTA";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Clock, Users, BarChart, CheckCircle } from "lucide-react";

const courses = [
  {
    title: "JEE Main & Advanced",
    badge: "Most Popular",
    duration: "2 Years",
    students: "500+ enrolled",
    level: "Class 11 & 12",
    img: "https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=700&q=80",
    desc: "Our flagship JEE program is designed to build deep conceptual understanding in Physics, Chemistry, and Mathematics. With regular mock tests, personalized feedback, and IIT alumni mentors, we prepare students for both JEE Main and Advanced.",
    highlights: [
      "Daily 4-hour structured classes",
      "Weekly full syllabus mock tests",
      "IIT/NIT alumni as mentors",
      "Comprehensive study material",
      "Online doubt clearing portal",
      "Previous year paper analysis",
    ],
  },
  {
    title: "NEET Preparation",
    badge: "High Demand",
    duration: "2 Years",
    students: "400+ enrolled",
    level: "Class 11 & 12",
    img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=700&q=80",
    desc: "A comprehensive NEET program covering Biology, Physics, and Chemistry with special emphasis on NCERT mastery. Our AIIMS-qualified faculty bring real medical insights into every class.",
    highlights: [
      "NCERT-focused teaching approach",
      "AIIMS & MBBS doctor faculty",
      "Biology special revision batches",
      "Chapter-wise practice tests",
      "Medical college counseling",
      "NEET PYQ deep analysis",
    ],
  },
  {
    title: "Class 9 & 10 Foundation",
    badge: "Foundation",
    duration: "1-2 Years",
    students: "600+ enrolled",
    level: "Class 9 & 10",
    img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=700&q=80",
    desc: "Build an unshakeable academic foundation with our class 9 & 10 program. We focus on board exam excellence while simultaneously preparing students for competitive exams ahead.",
    highlights: [
      "CBSE & ICSE board coverage",
      "Competitive exam readiness",
      "Monthly parent-teacher meetings",
      "Olympiad preparation included",
      "Career guidance sessions",
      "Scholarship opportunities",
    ],
  },
  {
    title: "Olympiad Training",
    badge: "Advanced",
    duration: "6 Months",
    students: "200+ enrolled",
    level: "Class 6 to 10",
    img: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=700&q=80",
    desc: "Specialized training for Math, Science, and Reasoning Olympiads at state, national, and international levels. Develop higher-order thinking and problem-solving skills beyond the standard curriculum.",
    highlights: [
      "IMO, NSO, IEO preparation",
      "Higher-order thinking focus",
      "International level training",
      "Small batch of 10 students",
      "Expert problem-solving sessions",
      "Certificate & award support",
    ],
  },
  {
    title: "Board Exam Excellence",
    badge: "Boards",
    duration: "1 Year",
    students: "800+ enrolled",
    level: "Class 12",
    img: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=700&q=80",
    desc: "Laser-focused Class 12 board preparation program for students targeting 90%+ scores. Covers all major subjects with exam technique, writing skills, and time management strategies.",
    highlights: [
      "All major subjects covered",
      "Exam writing technique training",
      "Sample paper solving sessions",
      "Last 10 year papers covered",
      "Score prediction tests",
      "Stress management workshops",
    ],
  },
  {
    title: "Crash Course",
    badge: "Short Term",
    duration: "60 Days",
    students: "300+ enrolled",
    level: "All Classes",
    img: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=700&q=80",
    desc: "An intensive 60-day crash course for students who need rapid revision and exam preparation. Perfect for last-minute preparation with focused topic coverage and rapid practice sessions.",
    highlights: [
      "Rapid concept revision",
      "High-yield topic focus",
      "Daily practice tests",
      "Expert tips and shortcuts",
      "Available online & offline",
      "Flexible timing batches",
    ],
  },
];

export default function CoursesPage() {
  return (
    <div className="w-full">

      {/* Page Header */}
      <section className="bg-[#0f2a5e] py-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1600&q=80"
            alt="Courses"
            fill
            className="object-cover opacity-10"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeUp>
            <Badge className="bg-amber-400 text-[#0f2a5e] font-semibold mb-4 px-3 py-1">
              Our Programs
            </Badge>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mt-3 mb-4">
              Courses We Offer
            </h1>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              From foundation to advanced competitive exam prep — we have the right program for every student at every stage.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Courses List */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-16">
            {courses.map((course, i) => (
              <FadeUp key={course.title} delay={0.1}>
                <Card className="overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
                  <div className={`grid grid-cols-1 lg:grid-cols-2 ${i % 2 !== 0 ? "lg:grid-flow-dense" : ""}`}>

                    {/* Image */}
                   {/* Image */}
                    <div className={`relative h-72 lg:h-full min-h-[320px] ${i % 2 !== 0 ? "lg:col-start-2" : ""}`}>
                      <Image
                        src={course.img}
                        alt={course.title}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0f2a5e]/40 to-transparent" />
                      <div className="absolute top-4 left-4 z-10">
                        <Badge className="bg-amber-400 text-[#0f2a5e] font-semibold">
                          {course.badge}
                        </Badge>
                      </div>
                    </div>

                    {/* Content */}
                    <CardContent className="p-10 flex flex-col justify-center gap-4">
                      <h2 className="text-2xl font-bold text-[#0f2a5e]">
                        {course.title}
                      </h2>

                      {/* Meta */}
                      <div className="flex flex-wrap gap-4">
                        <div className="flex items-center gap-1.5 text-slate-500 text-sm">
                          <Clock size={15} className="text-amber-500" />
                          {course.duration}
                        </div>
                        <div className="flex items-center gap-1.5 text-slate-500 text-sm">
                          <Users size={15} className="text-amber-500" />
                          {course.students}
                        </div>
                        <div className="flex items-center gap-1.5 text-slate-500 text-sm">
                          <BarChart size={15} className="text-amber-500" />
                          {course.level}
                        </div>
                      </div>

                      <p className="text-slate-500 text-sm leading-relaxed">
                        {course.desc}
                      </p>

                      {/* Highlights */}
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {course.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2 text-sm text-slate-600">
                            <CheckCircle size={15} className="text-amber-500 mt-0.5 shrink-0" />
                            {h}
                          </li>
                        ))}
                      </ul>

                      <div className="pt-2">
                        <BookingCTA text={`Book Demo for ${course.title}`} />
                      </div>
                    </CardContent>
                  </div>
                </Card>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-amber-400 py-14">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <FadeUp>
            <h2 className="text-3xl font-bold text-[#0f2a5e] mb-3">
              Not Sure Which Course Is Right?
            </h2>
            <p className="text-[#0f2a5e]/80 mb-6">
              Talk to our academic counselor for free and get a personalized recommendation.
            </p>
            <BookingCTA text="Get Free Counseling" />
          </FadeUp>
        </div>
      </section>

    </div>
  );
}