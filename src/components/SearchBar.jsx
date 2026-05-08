export default function SearchBar({ search, setSearch }) {
  return (
    <div className="flex justify-center my-4">
      <input
        className="w-full max-w-md p-2 border rounded-lg"
        type="text"
        placeholder="Search projects..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}