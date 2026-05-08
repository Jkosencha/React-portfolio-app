export default function ProjectCard({ project }) {
  return (
    <div className="bg-mauve-200 rounded-lg overflow-hidden">
      {/* <img src={project.image} className="h-40 w-full object-cover" /> */}
      <div className="p-4">
        <h3 className="font-bold text-lg">{project.title}</h3>
        <p className="text-gray-600 text-sm">{project.description}</p>
        <p className="text-amber-700 text-sm mt-2">{project.tech}</p>
      </div>
    </div>
  );
}