import { resumeData } from "../data/resumeData";

export default function Academics() {
  return (
    <section className="p-8 bg-gray-50 dark:bg-gray-900">
      <h2 className="text-3xl font-bold mb-6 text-center">Academic Achievements</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {resumeData.academics.map(academic => (
          <div key={academic.name} 
               className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 hover:scale-105 transition-transform">
            <h3 className="font-semibold text-xl mb-2">{academic.name}</h3>
            <div className="text-2xl font-bold text-blue-600 mb-2">{academic.grade}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">{academic.board} • {academic.year}</div>
            <p className="text-gray-700 dark:text-gray-300">{academic.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}