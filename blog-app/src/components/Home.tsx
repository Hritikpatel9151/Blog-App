'use client'

import Link from "next/link";
import React from "react";

export default function Userhome() {
    const features = [
        
            {
              title: "Fast Development",
              desc: "Leverage powerful tools like Next.js App Router and Tailwind CSS.",
            },
            {
              title: "Scalable by Design",
              desc: "Our modular system grows with your business.",
            },
            {
              title: "Built for Teams",
              desc: "Collaborate and ship faster, together.",
            },
          
    ]

  return (
    <main className="text-white bg-black min-h-screen px-8 md:px-20 py-16 space-y-24">
      {/* Hero Section */}
      <section className="text-center space-y-6">
        <h1 className="text-4xl md:text-6xl font-bold">
          Build smarter. Launch faster.
        </h1>
        <p className="text-gray-400 text-lg max-w-xl mx-auto">
          A modern platform to streamline your workflow, powered by Next.js &
          Tailwind.
        </p>
        <div className="flex justify-center gap-4">
          <button className="bg-white text-black px-6 py-3  cursor-pointer rounded font-semibold hover:bg-gray-200">
            Get Started
          </button>
          <button className="border border-white px-6 py-3 cursor-pointer rounded font-semibold hover:bg-white hover:text-black transition">
            Learn More
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <div key={index} className="p-6 bg-gray-900 rounded-lg shadow-md cursor-pointer ">
            <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
            <p className="text-gray-400">{feature.desc}</p>
          </div>
        ))}
      </section>

      {/* Call To Action */}
      <section className="text-center">
        <h2 className="text-3xl font-semibold mb-4">
          Ready to build something great?
        </h2>
        <button className="bg-white text-black px-8 py-3 rounded font-bold hover:bg-gray-200 cursor-pointer">
          <Link href="/register">Join Now</Link>
        </button>
      </section>
    </main>
  );
}
