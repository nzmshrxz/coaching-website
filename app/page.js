import Image from "next/image";
import Link from "next/link";
import FadeUp from "@/components/FadeUp";
import BookingCTA from "@/components/BookingCTA";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Trophy, Users, BookOpen, CheckCircle, ArrowRight } from "lucide-react";

const stats = [
  { value: "15,000+", label: "Students Taught", icon: Users },
  { value: "98%", label: "Success Rate", icon: Trophy },
  { value: "200+", label: "Expert Faculty", icon: BookOpen },
  { value: "18+", label: "Years Experience", icon: Star },
];

const courses = [
  {
    title: "JEE Main & Advanced",
    desc: "Comprehensive preparation for engineering entrance with concept clarity and problem-solving skills.",
    badge: "Most Popular",
    img: "https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=600&q=80",
  },
  {
    title: "NEET Preparation",
    desc: "Complete medical entrance coaching with Biology, Physics and Chemistry taught by top experts.",
    badge: "High Demand",
    img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&q=80",
  },
  {
    title: "Class 9 & 10 Foundation",
    desc: "Build a strong academic foundation with board exam focus and competitive exam readiness.",
    badge: "Foundation",
    img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80",
  },
  {
    title: "Olympiad Training",
    desc: "Specialized training for Math, Science and Reasoning Olympiads at national and international level.",
    badge: "Advanced",
    img: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=600&q=80",
  },
];

const whyUs = [
  "Small batch sizes for personalized attention",
  "Weekly tests and detailed performance reports",
  "Doubt clearing sessions 6 days a week",
  "Parent-teacher meetings every month",
  "Study material curated by IIT/AIIMS alumni",
  "Online + offline hybrid learning available",
];

const testimonials = [
  {
    name: "Priya Sharma",
    role: "JEE Advanced — AIR 142",
    text: "EduPeak completely transformed my preparation. The faculty here genuinely cares about every student's success.",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
  },
  {
    name: "Rahul Verma",
    role: "NEET — 720/720",
    text: "I scored a perfect 720 in NEET thanks to the rigorous practice and amazing Biology faculty at EduPeak.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
  },
  {
    name: "Ananya Singh",
    role: "Class 10 — 99.2% CBSE",
    text: "The foundation program gave me such clarity in every subject. I topped my school and district both!",
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
  },
];

export default function HomePage() {
  return (
    <div className="w-full">

      {/* Hero */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80"
            alt="Students studying"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f2a5e]/95 via-[#0f2a5e]/80 to-[#0f2a5e]/30" />
        </div>

        {/* Decorative circles */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-amber-400/10 rounded-full blur-3xl z-10" />
        <div className="absolute bottom-10 right-40 w-48 h-48 bg-blue-400/10 rounded-full blur-2xl z-10" />

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Left Content */}
            <div>
              <FadeUp>
                <div className="inline-flex items-center gap-2 bg-amber-400/20 border border-amber-400/40 text-amber-300 text-xs font-semibold px-4 py-2 rounded-full mb-6 tracking-wide">
                  🏆 India's Most Trusted Coaching Institute
                </div>
              </FadeUp>
              <FadeUp delay={0.1}>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                  Shape Your Future with
                  <span className="text-amber-400 block mt-1">Expert Guidance</span>
                </h1>
              </FadeUp>
              <FadeUp delay={0.2}>
                <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                  Join 15,000+ students who achieved their dreams with EduPeak. Expert faculty, proven methods, and unstoppable results for JEE, NEET, and Board exams.
                </p>
              </FadeUp>
              <FadeUp delay={0.3}>
                <div className="flex flex-wrap gap-4 mb-10">
                  <BookingCTA text="Book Free Demo Class" />
                  <Link
                    href="/courses"
                    className="flex items-center gap-2 text-white border border-white/40 hover:border-amber-400 hover:text-amber-400 px-6 py-3 rounded-full text-sm font-medium transition-all duration-300"
                  >
                    Explore Courses <ArrowRight size={16} />
                  </Link>
                </div>
              </FadeUp>
              <FadeUp delay={0.4}>
                <div className="flex flex-wrap gap-6">
                  {[
                    { value: "15,000+", label: "Students" },
                    { value: "98%", label: "Success Rate" },
                    { value: "18+ Yrs", label: "Experience" },
                  ].map((s) => (
                    <div key={s.label} className="text-center">
                      <p className="text-2xl font-bold text-amber-400">{s.value}</p>
                      <p className="text-slate-400 text-xs">{s.label}</p>
                    </div>
                  ))}
                </div>
              </FadeUp>
            </div>

            {/* Right — Floating Image Card */}
            <FadeUp delay={0.3}>
              <div className="hidden lg:block relative">
                <div className="relative w-full h-[480px] rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800&q=80"
                    alt="Students in classroom"
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f2a5e]/60 to-transparent" />
                </div>

                {/* Floating card 1 */}
                <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-4 flex items-center gap-3">
                  <div className="bg-amber-400 rounded-lg p-2">
                    <Trophy size={20} className="text-[#0f2a5e]" />
                  </div>
                  <div>
                    <p className="text-[#0f2a5e] font-bold text-sm">500+ Selections</p>
                    <p className="text-slate-400 text-xs">IIT & AIIMS 2024</p>
                  </div>
                </div>

                {/* Floating card 2 */}
                <div className="absolute -top-4 -right-4 bg-white rounded-xl shadow-xl p-4 flex items-center gap-3">
                  <div className="bg-green-100 rounded-lg p-2">
                    <Star size={20} className="text-green-600" />
                  </div>
                  <div>
                    <p className="text-[#0f2a5e] font-bold text-sm">4.9 / 5 Rating</p>
                    <p className="text-slate-400 text-xs">By 3,000+ parents</p>
                  </div>
                </div>

              </div>
            </FadeUp>

          </div>
        </div>
      </section>
      {/* Stats */}
      <section className="bg-amber-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <FadeUp key={stat.label} delay={i * 0.1}>
                <div className="text-center">
                  <stat.icon size={28} className="mx-auto mb-2 text-[#0f2a5e]" />
                  <p className="text-3xl font-bold text-[#0f2a5e]">{stat.value}</p>
                  <p className="text-[#0f2a5e]/80 text-sm font-medium">{stat.label}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="text-center mb-12">
              <p className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">What We Offer</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0f2a5e]">Our Courses</h2>
              <p className="text-slate-500 mt-3 max-w-xl mx-auto">
                Carefully designed programs to help every student reach their maximum potential.
              </p>
            </div>
          </FadeUp>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {courses.map((course, i) => (
              <FadeUp key={course.title} delay={i * 0.1}>
                <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 group">
                  <div className="relative h-44">
                    <Image
                      src={course.img}
                      alt={course.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <Badge className="bg-amber-400 text-[#0f2a5e] text-xs font-semibold">
                        {course.badge}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-bold text-[#0f2a5e] mb-2">{course.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{course.desc}</p>
                  </CardContent>
                </Card>
              </FadeUp>
            ))}
          </div>
          <FadeUp delay={0.3}>
            <div className="text-center mt-10">
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 text-[#0f2a5e] font-semibold hover:text-amber-500 transition-colors"
              >
                View All Courses <ArrowRight size={16} />
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <FadeUp>
              <div className="relative h-[420px] rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80"
                  alt="Why choose us"
                  fill
                  className="object-cover"
                />
              </div>
            </FadeUp>
            <FadeUp delay={0.2}>
              <div>
                <p className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">Why Choose Us</p>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#0f2a5e] mb-6">
                  We Don't Just Teach — We Transform
                </h2>
                <p className="text-slate-500 mb-8 leading-relaxed">
                  At EduPeak, every student gets the attention, resources, and support they need to succeed — not just in exams, but in life.
                </p>
                <ul className="space-y-3">
                  {whyUs.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <CheckCircle size={18} className="text-amber-500 mt-0.5 shrink-0" />
                      <span className="text-slate-600 text-sm">{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <BookingCTA />
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="text-center mb-12">
              <p className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">Student Stories</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0f2a5e]">What Our Students Say</h2>
            </div>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <FadeUp key={t.name} delay={i * 0.1}>
                <Card className="p-6 hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-0">
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, j) => (
                        <Star key={j} size={14} className="fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <p className="text-slate-600 text-sm leading-relaxed mb-5">"{t.text}"</p>
                    <div className="flex items-center gap-3">
                      <div className="relative w-10 h-10 rounded-full overflow-hidden">
                        <Image src={t.img} alt={t.name} fill className="object-cover" />
                      </div>
                      <div>
                        <p className="font-semibold text-[#0f2a5e] text-sm">{t.name}</p>
                        <p className="text-amber-500 text-xs">{t.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-[#0f2a5e] py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <FadeUp>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Start Your Success Journey?
            </h2>
            <p className="text-slate-300 mb-8 text-lg">
              Book a free demo class today and see why thousands of parents trust EduPeak.
            </p>
            <BookingCTA text="Book Free Demo Class Today" />
          </FadeUp>
        </div>
      </section>

    </div>
  );
}