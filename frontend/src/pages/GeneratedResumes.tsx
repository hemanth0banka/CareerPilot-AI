import { Search, Download, Trash2, Eye, FileText } from "lucide-react";

const resumes = [
  {
    id: 1,
    company: "Google",
    role: "Backend Engineer",
    ats: 95,
    date: "22 Jul 2026",
  },
  {
    id: 2,
    company: "Microsoft",
    role: "Software Engineer",
    ats: 91,
    date: "20 Jul 2026",
  },
  {
    id: 3,
    company: "Amazon",
    role: "SDE-1",
    ats: 89,
    date: "18 Jul 2026",
  },
];

const GeneratedResumes = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Generated Resumes</h1>
        <p className="text-gray-500 mt-2">
          Manage all AI-generated resumes.
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-5">
        <div className="flex items-center border rounded-lg px-3">
          <Search size={18} className="text-gray-400" />

          <input
            placeholder="Search resumes..."
            className="w-full px-3 py-3 outline-none"
          />
        </div>
      </div>

      <div className="grid gap-6">
        {resumes.map((resume) => (
          <div
            key={resume.id}
            className="bg-white rounded-xl shadow-sm p-6"
          >
            <div className="flex justify-between items-start">
              <div className="flex gap-4">
                <div className="bg-blue-100 p-4 rounded-xl">
                  <FileText className="text-blue-600" />
                </div>

                <div>
                  <h2 className="text-xl font-semibold">
                    {resume.role}
                  </h2>

                  <p className="text-gray-600 mt-1">
                    {resume.company}
                  </p>

                  <p className="text-sm text-gray-400 mt-2">
                    Generated on {resume.date}
                  </p>

                  <span className="inline-block mt-4 bg-green-100 text-green-700 px-3 py-1 rounded-full">
                    ATS Score: {resume.ats}%
                  </span>
                </div>
              </div>

              <div className="flex gap-3">
                <button className="border rounded-lg p-3 hover:bg-gray-100">
                  <Eye size={18} />
                </button>

                <button className="border rounded-lg p-3 hover:bg-gray-100">
                  <Download size={18} />
                </button>

                <button className="border rounded-lg p-3 hover:bg-red-100 text-red-600">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GeneratedResumes;