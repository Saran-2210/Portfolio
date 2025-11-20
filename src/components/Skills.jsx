import { resumeData } from "../data/resumeData";

export default function Skills() {
  return (
    <section className="p-8 bg-gray-100 dark:bg-gray-900">
      <h2 className="text-3xl font-bold mb-6 text-center">Skills</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {resumeData.skills.map(skill => (
          <div key={skill.name} className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow hover:scale-105 transition-transform">
            <h3 className="font-semibold text-lg">{skill.name}</h3>
            <div className="w-full bg-gray-300 rounded-full h-3 mt-2">
              <div className="bg-indigo-500 h-3 rounded-full" style={{ width: skill.level }}></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
