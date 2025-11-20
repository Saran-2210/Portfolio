import { resumeData } from "../data/resumeData";

export default function Summary() {
  return (
    <section className="p-8 bg-white dark:bg-gray-800">
      <h2 className="text-3xl font-bold mb-6 text-center">Summary</h2>
      <div className="max-w-4xl mx-auto">
        <div className="bg-gray-100 dark:bg-gray-900 rounded-lg shadow p-6">
          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            {resumeData.bio}
          </p>
        </div>
      </div>
    </section>
  );
}