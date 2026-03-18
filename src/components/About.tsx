import { personalInfo } from "../data/portfolioData";

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Me</h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-1 gap-12 items-center">
          <div className="space-y-8 max-w-4xl mx-auto text-center">
            <p className="text-lg text-gray-600 leading-relaxed">
              {personalInfo.about}
            </p>

            <div className="text-center">
              <h4 className="font-semibold text-gray-900 mb-3">Experience</h4>
              <div className="space-y-2 text-sm text-gray-600">
                <p>
                  <span className="font-medium">Years:</span> 2+
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
