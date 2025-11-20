import { resumeData } from "../data/resumeData";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-r from-purple-500 to-indigo-600 text-white text-center p-4">
      
      {/* Name with Fade-in */}
      <h1 className="text-5xl md:text-6xl font-bold animate-fadeIn">
        Hi, I'm {resumeData.name}
      </h1>
      
      {/* Tagline with Slide-in */}
      <p className="mt-4 text-2xl md:text-3xl animate-slideIn">
        {resumeData.tagline}
      </p>
      
      {/* Social Links with Bounce */}
      <div className="mt-6 flex gap-4 animate-bounceCustom">
        {Object.entries(resumeData.socialLinks).map(([key, link]) => (
          <a key={key} href={link} target="_blank" rel="noopener noreferrer"
             className="hover:scale-110 transition-transform duration-300">
            <img src={`/assests/${key}.svg`} alt={key} className="w-10 h-10"/>
          </a>
        ))}
      </div>
    </section>
  );
}
