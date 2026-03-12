import Image from "next/image";
import FadeUp from "@/components/FadeUp";
import BookingCTA from "@/components/BookingCTA";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Award, BookOpen } from "lucide-react";

const faculty = [
  {
    name: "Dr. Rajesh Kumar",
    subject: "Physics",
    qualification: "Ph.D — IIT Delhi",
    experience: "15 Years Experience",
    students: "3,000+ Students Taught",
    bio: "Former IIT Delhi researcher with a passion for making complex Physics concepts simple and intuitive. Known for his visual teaching style and problem-solving shortcuts.",
    img: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&q=80",
    badge: "JEE Expert",
    achievements: ["IIT Delhi Gold Medalist", "Best Teacher Award 2022", "Author of 3 Physics books"],
  },
  {
    name: "Dr. Priya Nair",
    subject: "Biology",
    qualification: "MBBS, MD — AIIMS Delhi",
    experience: "12 Years Experience",
    students: "2,500+ Students Taught",
    bio: "AIIMS graduate who left clinical practice to mentor future doctors. Her NCERT-based teaching has helped hundreds of students crack NEET with top scores.",
    img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&q=80",
    badge: "NEET Expert",
    achievements: ["AIIMS Top Ranker 2009", "NEET Faculty of the Year", "500+ NEET selections"],
  },
  {
    name: "Prof. Anil Sharma",
    subject: "Mathematics",
    experience: "18 Years Experience",
    qualification: "M.Sc Mathematics — DU",
    students: "4,000+ Students Taught",
    bio: "With 18 years of JEE coaching experience, Prof. Sharma is legendary for his ability to make Calculus and Algebra feel effortless. His batch results speak for themselves.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    badge: "JEE Expert",
    achievements: ["JEE Advanced AIR 12 Alumni", "200+ IIT selections", "Math Olympiad Coach"],
  },
  {
    name: "Dr. Sunita Verma",
    subject: "Chemistry",
    qualification: "Ph.D Chemistry — BHU",
    experience: "10 Years Experience",
    students: "2,000+ Students Taught",
    bio: "Organic Chemistry specialist who transforms the most feared subject into students' strongest scoring area. Her mnemonics and reaction maps are legendary among students.",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    badge: "JEE & NEET",
    achievements: ["BHU Gold Medalist", "Chemistry Olympiad Mentor", "Published researcher"],
  },
  {
    name: "Mr. Vikram Singh",
    subject: "English & Reasoning",
    qualification: "M.A English — JNU",
    experience: "8 Years Experience",
    students: "1,800+ Students Taught",
    bio: "JNU alumnus specializing in English communication and logical reasoning. Helps students excel in board exams and develop strong analytical skills for competitive exams.",
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    badge: "Foundation",
    achievements: ["JNU Best Scholar Award", "Reasoning Olympiad Coach", "Communication Skills Trainer"],
  },
  {
    name: "Ms. Kavya Reddy",
    subject: "Biology & Science",
    qualification: "M.Sc Biotechnology — Hyderabad",
    experience: "6 Years Experience",
    students: "1,200+ Students Taught",
    bio: "Young and dynamic educator who connects with students through real-world examples and interactive sessions. Specializes in class 9 & 10 Science foundation programs.",
    img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
    badge: "Foundation",
    achievements: ["University Topper 2017", "Young Educator Award", "Digital teaching pioneer"],
  },
];

export default function FacultyPage() {
  return (
    <div className="w-full">

      {/* Page Header */}
      <section className="bg-[#0f2a5e] py-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1600&q=80"
            alt="Faculty"
            fill
            className="object-cover opacity-10"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeUp>
            <Badge className="bg-amber-400 text-[#0f2a5e] font-semibold mb-4 px-3 py-1">
              Meet The Team
            </Badge>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mt-3 mb-4">
              Our Expert Faculty
            </h1>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Learn from the best — IIT, AIIMS, and top university alumni who are dedicated to your success.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Faculty Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {faculty.map((member, i) => (
              <FadeUp key={member.name} delay={i * 0.1}>
                <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300 group h-full">

                  {/* Image */}
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={member.img}
                      alt={member.name}
                      fill
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f2a5e]/70 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-bold text-lg">{member.name}</h3>
                      <p className="text-amber-300 text-sm">{member.subject}</p>
                    </div>
                    <div className="absolute top-4 right-4 z-10">
                      <Badge className="bg-amber-400 text-[#0f2a5e] text-xs font-semibold">
                        {member.badge}
                      </Badge>
                    </div>
                  </div>

                  <CardContent className="p-6 flex flex-col gap-4">

                    {/* Meta */}
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-2 text-slate-500 text-sm">
                        <GraduationCap size={15} className="text-amber-500 shrink-0" />
                        {member.qualification}
                      </div>
                      <div className="flex items-center gap-2 text-slate-500 text-sm">
                        <Award size={15} className="text-amber-500 shrink-0" />
                        {member.experience}
                      </div>
                      <div className="flex items-center gap-2 text-slate-500 text-sm">
                        <BookOpen size={15} className="text-amber-500 shrink-0" />
                        {member.students}
                      </div>
                    </div>

                    <p className="text-slate-500 text-sm leading-relaxed">
                      {member.bio}
                    </p>

                    {/* Achievements */}
                    <div>
                      <p className="text-xs font-semibold text-[#0f2a5e] uppercase tracking-wider mb-2">
                        Achievements
                      </p>
                      <ul className="flex flex-col gap-1">
                        {member.achievements.map((a) => (
                          <li key={a} className="flex items-center gap-2 text-xs text-slate-500">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                            {a}
                          </li>
                        ))}
                      </ul>
                    </div>

                  </CardContent>
                </Card>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-50 py-14">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <FadeUp>
            <h2 className="text-3xl font-bold text-[#0f2a5e] mb-3">
              Learn Directly From The Best
            </h2>
            <p className="text-slate-500 mb-6">
              Book a free demo class and experience our faculty's teaching style firsthand.
            </p>
            <BookingCTA />
          </FadeUp>
        </div>
      </section>

    </div>
  );
}