import { resumeData } from "../data/resumeData";

export default function Experience() {
  return (
    <section className="p-8 bg-gray-50 dark:bg-gray-900">
      <h2 className="text-3xl font-bold mb-6 text-center">Experience</h2>
      <div className="space-y-6">
        {resumeData.experience.map((exp, idx) => (
          <div key={idx} className="border-l-4 border-indigo-500 pl-4">
            <h3 className="font-semibold text-xl">{exp.role} - {exp.company}</h3>
            <p className="text-sm text-gray-500">{exp.duration}</p>
            <p>{exp.details}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
