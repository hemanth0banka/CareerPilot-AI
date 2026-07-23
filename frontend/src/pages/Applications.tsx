import { Search, ExternalLink } from "lucide-react";

const applications = [
  {
    id: 1,
    company: "Google",
    role: "Backend Software Engineer",
    date: "22 Jul 2026",
    status: "Interview",
  },
  {
    id: 2,
    company: "Microsoft",
    role: "Software Engineer",
    date: "20 Jul 2026",
    status: "Applied",
  },
  {
    id: 3,
    company: "Amazon",
    role: "SDE-1",
    date: "18 Jul 2026",
    status: "Rejected",
  },
  {
    id: 4,
    company: "Adobe",
    role: "Java Developer",
    date: "15 Jul 2026",
    status: "Offer",
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "Applied":
      return "bg-blue-100 text-blue-700";
    case "Interview":
      return "bg-yellow-100 text-yellow-700";
    case "Offer":
      return "bg-green-100 text-green-700";
    case "Rejected":
      return "bg-red-100 text-red-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
};

const Applications = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Applications</h1>
        <p className="text-gray-500 mt-2">
          Track all your job applications in one place.
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-5">
        <div className="flex items-center border rounded-lg px-3">
          <Search size={18} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search applications..."
            className="w-full px-3 py-3 outline-none"
          />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr className="text-left">
              <th className="p-5">Company</th>
              <th>Role</th>
              <th>Applied On</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {applications.map((app) => (
              <tr key={app.id} className="border-t hover:bg-gray-50">
                <td className="p-5 font-semibold">{app.company}</td>
                <td>{app.role}</td>
                <td>{app.date}</td>
                <td>
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${getStatusColor(
                      app.status
                    )}`}
                  >
                    {app.status}
                  </span>
                </td>
                <td>
                  <button className="flex items-center gap-2 text-blue-600 hover:text-blue-800">
                    View
                    <ExternalLink size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Applications;