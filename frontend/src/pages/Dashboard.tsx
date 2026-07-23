import {
  Briefcase,
  Bookmark,
  FileText,
  FolderOpen,
} from "lucide-react";

const stats = [
  {
    title: "Jobs",
    value: "248",
    icon: Briefcase,
    color: "bg-blue-500",
  },
  {
    title: "Saved Jobs",
    value: "34",
    icon: Bookmark,
    color: "bg-green-500",
  },
  {
    title: "Applications",
    value: "18",
    icon: FolderOpen,
    color: "bg-purple-500",
  },
  {
    title: "Generated Resumes",
    value: "11",
    icon: FileText,
    color: "bg-orange-500",
  },
];

const Dashboard = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">
          Welcome Back 👋
        </h1>

        <p className="text-gray-500 mt-2">
          Here's an overview of your job search.
        </p>
      </div>

      {/* Stats */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="bg-white rounded-xl shadow-sm p-6 flex justify-between items-center"
            >
              <div>
                <p className="text-gray-500">{item.title}</p>

                <h2 className="text-3xl font-bold mt-2">
                  {item.value}
                </h2>
              </div>

              <div
                className={`h-14 w-14 rounded-xl flex items-center justify-center ${item.color}`}
              >
                <Icon className="text-white" size={26} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Jobs */}

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-semibold mb-5">
          Recent Jobs
        </h2>

        <div className="space-y-4">
          {[
            "Backend Developer",
            "Full Stack Engineer",
            "Software Engineer",
            "Java Developer",
          ].map((job) => (
            <div
              key={job}
              className="border rounded-lg p-4 flex justify-between items-center"
            >
              <div>
                <h3 className="font-semibold">{job}</h3>

                <p className="text-gray-500">
                  Google • Hyderabad
                </p>
              </div>

              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
                View
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Applications */}

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-semibold mb-5">
          Recent Applications
        </h2>

        <table className="w-full">
          <thead>
            <tr className="text-left border-b">
              <th className="py-3">Company</th>
              <th>Role</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-b">
              <td className="py-4">Google</td>
              <td>SWE</td>
              <td>
                <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full">
                  Interview
                </span>
              </td>
            </tr>

            <tr className="border-b">
              <td className="py-4">Amazon</td>
              <td>SDE-1</td>
              <td>
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
                  Applied
                </span>
              </td>
            </tr>

            <tr>
              <td className="py-4">Microsoft</td>
              <td>Backend Engineer</td>
              <td>
                <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full">
                  Rejected
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;