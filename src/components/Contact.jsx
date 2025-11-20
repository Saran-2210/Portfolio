import { resumeData } from "../data/resumeData";

export default function Contact() {
  return (
    <section className="p-8 bg-gray-100 dark:bg-gray-800 text-center">
      <h2 className="text-3xl font-bold mb-6">Contact</h2>
      <p className="mb-4">{resumeData.contact.message}</p>
      <p>Email: <a href={`mailto:${resumeData.contact.email}`} className="text-indigo-500">{resumeData.contact.email}</a></p>
      <p>Phone: {resumeData.contact.phone}</p>
    </section>
  );
}
