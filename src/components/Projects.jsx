import { resumeData } from "../data/resumeData";

export default function Projects() {
  return (
    <section className="p-8 bg-white dark:bg-gray-800">
      <h2 className="text-3xl font-bold mb-6 text-center">Projects</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {resumeData.projects.map(project => (
          <a key={project.name} href={project.live || project.github} target="_blank" rel="noopener noreferrer"
             className="bg-gray-100 dark:bg-gray-900 rounded-lg shadow p-4 hover:scale-105 transition-transform">
            <img src={project.image} alt={project.name} className="w-16 h-16 rounded mb-4"/>
            <h3 className="font-semibold text-xl">{project.name}</h3>
            <p>{project.description}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
