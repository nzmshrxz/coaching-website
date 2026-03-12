import Image from "next/image";
import FadeUp from "@/components/FadeUp";
import BookingCTA from "@/components/BookingCTA";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Trophy, Star, TrendingUp, Award } from "lucide-react";

const stats = [
  { value: "500+", label: "IIT Selections", icon: Trophy },
  { value: "400+", label: "NEET Selections", icon: Award },
  { value: "98%", label: "Board Pass Rate", icon: TrendingUp },
  { value: "50+", label: "AIR Top 100", icon: Star },
];

const toppers = [
  {
    name: "Aryan Mehta",
    exam: "JEE Advanced",
    rank: "AIR 47",
    score: "312/360",
    year: "2024",
    college: "IIT Bombay — CSE",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=80",
  },
  {
    name: "Sneha Patel",
    exam: "NEET",
    rank: "AIR 23",
    score: "715/720",
    year: "2024",
    college: "AIIMS New Delhi",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80",
  },
  {
    name: "Rohan Gupta",
    exam: "JEE Advanced",
    rank: "AIR 112",
    score: "298/360",
    year: "2024",
    college: "IIT Delhi — EE",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80",
  },
  {
    name: "Aisha Khan",
    exam: "NEET",
    rank: "AIR 89",
    score: "708/720",
    year: "2024",
    college: "AIIMS Jodhpur",
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&q=80",
  },
  {
    name: "Dev Sharma",
    exam: "JEE Main",
    rank: "99.8 Percentile",
    score: "298/300",
    year: "2024",
    college: "NIT Trichy — CSE",
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80",
  },
  {
    name: "Pooja Iyer",
    exam: "CBSE Class 12",
    rank: "District Topper",
    score: "99.2%",
    year: "2024",
    college: "Delhi University — Science",
    img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&q=80",
  },
];

const yearlyResults = [
  { year: "2024", jee: 142, neet: 118, boards: "98%", olympiad: 34 },
  { year: "2023", jee: 128, neet: 104, boards: "97%", olympiad: 28 },
  { year: "2022", jee: 115, neet: 96, boards: "96%", olympiad: 22 },
  { year: "2021", jee: 98, neet: 87, boards: "95%", olympiad: 18 },
];

export default function ResultsPage() {
  return (
    <div className="w-full">

      {/* Page Header */}
      <section className="bg-[#0f2a5e] py-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1600&q=80"
            alt="Results"
            fill
            className="object-cover opacity-10"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeUp>
            <Badge className="bg-amber-400 text-[#0f2a5e] font-semibold mb-4 px-3 py-1">
              Our Track Record
            </Badge>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mt-3 mb-4">
              Results That Speak
            </h1>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Year after year, EduPeak students consistently top JEE, NEET, Boards and Olympiads across India.
            </p>
          </FadeUp>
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

      {/* Toppers Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="text-center mb-12">
              <p className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">
                Class of 2024
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0f2a5e]">
                Our Star Performers
              </h2>
              <p className="text-slate-500 mt-3 max-w-xl mx-auto">
                Meet the students who made EduPeak proud with their outstanding achievements.
              </p>
            </div>
          </FadeUp>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {toppers.map((topper, i) => (
              <FadeUp key={topper.name} delay={i * 0.1}>
                <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={topper.img}
                      alt={topper.name}
                      fill
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f2a5e]/80 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <p className="text-white font-bold text-lg">{topper.name}</p>
                      <p className="text-amber-300 text-sm">{topper.college}</p>
                    </div>
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-amber-400 text-[#0f2a5e] font-bold text-sm">
                        {topper.rank}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="text-[#0f2a5e] font-semibold text-sm">{topper.exam}</p>
                        <p className="text-slate-400 text-xs">{topper.year}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-amber-500 font-bold text-lg">{topper.score}</p>
                        <p className="text-slate-400 text-xs">Score</p>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, j) => (
                        <Star key={j} size={12} className="fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Yearly Results Table */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="text-center mb-12">
              <p className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-2">
                Year on Year
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0f2a5e]">
                Consistent Excellence
              </h2>
            </div>
          </FadeUp>
          <FadeUp delay={0.2}>
            <div className="overflow-x-auto rounded-xl shadow-md">
              <table className="w-full bg-white">
                <thead>
                  <tr className="bg-[#0f2a5e] text-white">
                    <th className="px-6 py-4 text-left text-sm font-semibold">Year</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold">JEE Selections</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold">NEET Selections</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold">Board Result</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold">Olympiad Medals</th>
                  </tr>
                </thead>
                <tbody>
                  {yearlyResults.map((row, i) => (
                    <tr
                      key={row.year}
                      className={`border-b border-slate-100 ${i % 2 === 0 ? "bg-white" : "bg-slate-50"}`}
                    >
                      <td className="px-6 py-4 font-bold text-[#0f2a5e]">{row.year}</td>
                      <td className="px-6 py-4 text-center text-slate-600">{row.jee}</td>
                      <td className="px-6 py-4 text-center text-slate-600">{row.neet}</td>
                      <td className="px-6 py-4 text-center">
                        <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 rounded-full">
                          {row.boards}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center text-slate-600">{row.olympiad}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0f2a5e] py-14">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <FadeUp>
            <h2 className="text-3xl font-bold text-white mb-3">
              Your Name Could Be Here Next Year
            </h2>
            <p className="text-slate-300 mb-6">
              Join EduPeak today and start your journey towards a top rank.
            </p>
            <BookingCTA text="Start Your Journey" />
          </FadeUp>
        </div>
      </section>

    </div>
  );
}