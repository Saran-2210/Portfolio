import { resumeData } from "../data/resumeData";

export default function Skills() {
  return (
    <section className="p-8 bg-gray-100 dark:bg-gray-900">
      <h2 className="text-3xl font-bold mb-6 text-center">Skills</h2>
      <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
        {resumeData.skills.map(skill => (
          <div key={skill.name} className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 hover:scale-105 transition-transform text-center">
            <h3 className="font-semibold text-xl text-blue-600 dark:text-blue-400">{skill.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
