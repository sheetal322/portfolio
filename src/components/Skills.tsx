import { skills } from "../data/portfolioData";

const Skills = () => {
  const skillsByCategory = skills.reduce(
    (acc, skill) => {
      if (!acc[skill.category]) {
        acc[skill.category] = [];
      }
      acc[skill.category].push(skill);
      return acc;
    },
    {} as Record<string, typeof skills>,
  );

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Technical Skills
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Object.entries(skillsByCategory).map(
            ([category, categorySkills]) => (
              <div key={category}>
                <div className="bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900 text-white rounded-lg shadow-md">
                  <h3 className="text-xl font-semibold text-white p-4">
                    {category}
                  </h3>
                </div>
                <div className="space-y-3 p-6 bg-primary-50 rounded-b-lg">
                  {categorySkills.map((skill) => (
                    <div key={skill.name} className="flex items-center">
                      <span className="font-medium">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
};

export default Skills;
