import { Search, MapPin, Building2 } from "lucide-react";

const jobs = [
  {
    id: 1,
    title: "Backend Developer",
    company: "Google",
    location: "Hyderabad",
    type: "Full Time",
  },
  {
    id: 2,
    title: "Software Engineer",
    company: "Microsoft",
    location: "Bangalore",
    type: "Full Time",
  },
  {
    id: 3,
    title: "Full Stack Developer",
    company: "Amazon",
    location: "Chennai",
    type: "Remote",
  },
  {
    id: 4,
    title: "Java Developer",
    company: "Adobe",
    location: "Pune",
    type: "Hybrid",
  },
];

const Jobs = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Jobs</h1>
        <p className="text-gray-500 mt-2">
          Find your next opportunity.
        </p>
      </div>

      {/* Search */}

      <div className="bg-white rounded-xl shadow-sm p-5 flex gap-4">
        <div className="flex items-center flex-1 border rounded-lg px-3">
          <Search size={18} className="text-gray-400" />

          <input
            placeholder="Search jobs..."
            className="w-full px-3 py-3 outline-none"
          />
        </div>

        <select className="border rounded-lg px-4">
          <option>All</option>
          <option>Remote</option>
          <option>Hybrid</option>
          <option>Full Time</option>
        </select>
      </div>

      {/* Job Cards */}

      <div className="grid gap-6">
        {jobs.map((job) => (
          <div
            key={job.id}
            className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition"
          >
            <div className="flex justify-between">
              <div>
                <h2 className="text-xl font-bold">
                  {job.title}
                </h2>

                <div className="flex items-center gap-2 mt-3 text-gray-600">
                  <Building2 size={18} />
                  {job.company}
                </div>

                <div className="flex items-center gap-2 mt-2 text-gray-600">
                  <MapPin size={18} />
                  {job.location}
                </div>

                <span className="inline-block mt-4 bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                  {job.type}
                </span>
              </div>

              <div className="flex flex-col gap-3">
                <button className="bg-blue-600 text-white px-5 py-2 rounded-lg">
                  View
                </button>

                <button className="border px-5 py-2 rounded-lg">
                  Save
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Jobs;