import React from "react";

const About = () => {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">

        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-sm font-semibold tracking-widest uppercase text-orange-600">
            About SCC
          </h2>
          <p className="mt-4 text-4xl font-extrabold tracking-tight text-gray-900">
            Student Career Committee
          </p>
          <p className="mt-6 text-lg text-gray-600 leading-relaxed">
            Empowering the next generation of technology professionals through
            industry exposure, skill development, and career readiness.
          </p>
        </div>

        {/* INTRO */}
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-700 text-lg leading-relaxed">
            The <strong>Student Career Committee (SCC)</strong> is a student-led
            body under the School of Computer Science & Engineering at Lovely
            Professional University. SCC serves as a bridge between students and
            industry, helping learners transition from academic environments to
            professional careers through structured initiatives and practical
            exposure.
          </p>
        </div>

        {/* FEATURES */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* Feature 1 */}
          <div className="flex gap-6">
            <div className="flex-shrink-0 h-12 w-12 rounded-md bg-orange-100 text-orange-600 flex items-center justify-center font-bold">
              01
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                Industry Engagement
              </h3>
              <p className="mt-2 text-gray-600 leading-relaxed">
                We connect students with industry professionals through guest
                lectures, expert talks, mentorship programs, and corporate
                interactions.
              </p>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="flex gap-6">
            <div className="flex-shrink-0 h-12 w-12 rounded-md bg-orange-100 text-orange-600 flex items-center justify-center font-bold">
              02
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                Career Preparation
              </h3>
              <p className="mt-2 text-gray-600 leading-relaxed">
                SCC equips students with essential skills for internships,
                placements, research opportunities, and higher education
                pathways.
              </p>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="flex gap-6">
            <div className="flex-shrink-0 h-12 w-12 rounded-md bg-orange-100 text-orange-600 flex items-center justify-center font-bold">
              03
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                Career Guidance & Mentorship
              </h3>
              <p className="mt-2 text-gray-600 leading-relaxed">
                Personalized guidance, resume reviews, mock interviews, and
                counseling sessions help students make informed career
                decisions.
              </p>
            </div>
          </div>

          {/* Feature 4 */}
          <div className="flex gap-6">
            <div className="flex-shrink-0 h-12 w-12 rounded-md bg-orange-100 text-orange-600 flex items-center justify-center font-bold">
              04
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                Collaborative Ecosystem
              </h3>
              <p className="mt-2 text-gray-600 leading-relaxed">
                We foster collaboration between academia and industry, creating
                long-term value for students, faculty, and corporate partners.
              </p>
            </div>
          </div>

        </div>

        {/* CLOSING */}
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-lg text-gray-700 leading-relaxed">
            Through consistent efforts, SCC aims to build confident,
            industry-ready graduates who can contribute meaningfully to the
            evolving technology landscape.
          </p>
        </div>

      </div>
    </section>
  );
};

export default About;
