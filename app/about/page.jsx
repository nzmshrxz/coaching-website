import Image from "next/image";
import FadeUp from "@/components/FadeUp";
import BookingCTA from "@/components/BookingCTA";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Target, Eye, Shield, Users, Trophy, BookOpen, Star } from "lucide-react";

const timeline = [
  {
    year: "2005",
    title: "The Beginning",
    desc: "EduPeak was founded by Dr. Rajesh Kumar in a small room with just 12 students and a dream to make quality education accessible to all.",
  },
  {
    year: "2008",
    title: "First Big Results",
    desc: "Our first batch produced 3 IIT selections — validating our teaching methodology and putting EduPeak on the map.",
  },
  {
    year: "2012",
    title: "New Campus",
    desc: "Moved to our current 3-floor campus with state-of-the-art classrooms, labs, and a dedicated library for 500+ students.",
  },
  {
    year: "2016",
    title: "NEET Division Launched",
    desc: "Expanded into medical entrance coaching with AIIMS-qualified faculty, producing top NEET rankers from day one.",
  },
  {
    year: "2020",
    title: "Going Hybrid",
    desc: "Launched our online learning platform during the pandemic, ensuring zero disruption to students' preparation.",
  },
  {
    year: "2024",
    title: "15,000+ Success Stories",
    desc: "Today EduPeak stands tall with 15,000+ alumni in top colleges across India, 200+ faculty, and a legacy of excellence.",
  },
];

const values = [
  {
    icon: Heart,
    title: "Student First",
    desc: "Every decision we make is centered around the student's growth, wellbeing, and long-term success.",
  },
  {
    icon: Target,
    title: "Result Oriented",
    desc: "We set clear goals, track progress rigorously, and ensure every student reaches their maximum potential.",
  },
  {
    icon: Eye,
    title: "Transparent",
    desc: "We believe in honest communication with students and parents — no false promises, only real results.",
  },
  {
    icon: Shield,
    title: "Trustworthy",
    desc: "Parents trust us with their children's futures. We honor that trust with integrity and dedication every day.",
  },
];

const team = [
  {
    name: "Dr. Rajesh Kumar",
    role: "Founder & Director",
    img: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=300&q=80",
  },
  {
    name: "Mrs. Sunita Kumar",
    role: "Co-Founder & Academic Head",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&q=80",
  },
  {
    name: "Mr. Amit Saxena",
    role: "Operations Director",
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80",
  },
];

const milestones = [
  { icon: Users, value: "15,000+", label: "Students Taught" },
  { icon: Trophy, value: "900+", label: "IIT & NEET Selections" },
  { icon: BookOpen, value: "200+", label: "Expert Faculty" },
  { icon: Star, value: "18+", label: "Years of Excellence" },
];

export default function AboutPage() {
  return (
    <div className="w-full">

      {/* Page Header */}
      <section className="bg-[#0f2a5e] py-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1600&q=80"
            alt="About EduPeak"
            fill
            className="object-cover opacity-10"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeUp>
            <Badge className="bg-amber-400 text-[#0f2a5e] font-semibold mb-4 px-3 py-1">
              Our Story
            </Badge>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mt-3 mb-4">
              About EduPeak
            </h1>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              18 years of transforming students into toppers — one dream at a time.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <FadeUp>
              <div className="relative h-[440px] rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80"
                  alt="Our Story"
                  fill
                  className="object-cover"
                />
              </div>
            </FadeUp>
            <FadeUp delay={0.2}>
              <div>
                <p className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">
                  Who We Are
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#0f2a5e] mb-6">
                  Born From a Passion for Education
                </h2>
                <p className="text-slate-500 leading-relaxed mb-4">
                  EduPeak was founded in 2005 by Dr. Rajesh Kumar, an IIT Delhi alumnus who believed that every student — regardless of background — deserves access to world-class coaching.
                </p>
                <p className="text-slate-500 leading-relaxed mb-4">
                  What started as a small tutoring center with 12 students has grown into one of Delhi's most trusted coaching institutes, with over 15,000 alumni now studying and working at India's top institutions.
                </p>
                <p className="text-slate-500 leading-relaxed mb-8">
                  Our philosophy is simple: combine the best faculty, the right study material, and genuine care for every student — and results will follow. That philosophy hasn't changed in 18 years.
                </p>
                <BookingCTA />
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="bg-amber-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {milestones.map((m, i) => (
              <FadeUp key={m.label} delay={i * 0.1}>
                <div className="text-center">
                  <m.icon size={28} className="mx-auto mb-2 text-[#0f2a5e]" />
                  <p className="text-3xl font-bold text-[#0f2a5e]">{m.value}</p>
                  <p className="text-[#0f2a5e]/80 text-sm font-medium">{m.label}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="text-center mb-12">
              <p className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">
                Our Journey
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0f2a5e]">
                18 Years of Growth
              </h2>
            </div>
          </FadeUp>
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-amber-200" />
            <div className="flex flex-col gap-10">
              {timeline.map((item, i) => (
                <FadeUp key={item.year} delay={i * 0.1}>
                  <div className="flex gap-6 items-start">
                    <div className="relative z-10 flex-shrink-0 w-12 h-12 bg-amber-400 rounded-full flex items-center justify-center shadow-md">
                      <span className="text-[#0f2a5e] font-bold text-xs">{item.year}</span>
                    </div>
                    <div className="bg-white rounded-xl p-5 shadow-sm flex-1 border border-slate-100">
                      <h3 className="text-[#0f2a5e] font-bold mb-1">{item.title}</h3>
                      <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="text-center mb-12">
              <p className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">
                What We Stand For
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0f2a5e]">
                Our Core Values
              </h2>
            </div>
          </FadeUp>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <FadeUp key={v.title} delay={i * 0.1}>
                <Card className="p-6 text-center hover:shadow-lg transition-shadow duration-300 group">
                  <CardContent className="p-0">
                    <div className="w-14 h-14 bg-amber-50 group-hover:bg-amber-400 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-colors duration-300">
                      <v.icon size={24} className="text-amber-500 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <h3 className="text-[#0f2a5e] font-bold mb-2">{v.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{v.desc}</p>
                  </CardContent>
                </Card>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="text-center mb-12">
              <p className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">
                Leadership
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0f2a5e]">
                The People Behind EduPeak
              </h2>
            </div>
          </FadeUp>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <FadeUp key={member.name} delay={i * 0.1}>
                <div className="text-center">
                  <div className="relative w-32 h-32 rounded-full overflow-hidden mx-auto mb-4 shadow-lg">
                    <Image
                      src={member.img}
                      alt={member.name}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                  <h3 className="text-[#0f2a5e] font-bold">{member.name}</h3>
                  <p className="text-amber-500 text-sm">{member.role}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0f2a5e] py-14">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <FadeUp>
            <h2 className="text-3xl font-bold text-white mb-3">
              Become Part of the EduPeak Family
            </h2>
            <p className="text-slate-300 mb-6">
              Join thousands of students and parents who trust EduPeak for academic excellence.
            </p>
            <BookingCTA text="Book Free Demo Class" />
          </FadeUp>
        </div>
      </section>

    </div>
  );
}