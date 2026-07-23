import { useState } from "react";
import { FileText, Sparkles } from "lucide-react";

const ResumeGenerator = () => {
  const [jobTitle, setJobTitle] = useState("");
  const [company, setCompany] = useState("");
  const [jobDescription, setJobDescription] = useState("");

  const handleGenerate = () => {
    alert("Resume generation will be connected to the backend.");
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">AI Resume Generator</h1>
        <p className="text-gray-500 mt-2">
          Generate an ATS-friendly resume tailored to a job description.
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-8 space-y-6">
        <div>
          <label className="block mb-2 font-medium">
            Job Title
          </label>

          <input
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
            className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Backend Developer"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Company
          </label>

          <input
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Google"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Job Description
          </label>

          <textarea
            rows={10}
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Paste the complete job description here..."
          />
        </div>

        <button
          onClick={handleGenerate}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
        >
          <Sparkles size={20} />
          Generate Resume
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-8">
        <div className="flex items-center gap-3 mb-4">
          <FileText className="text-blue-600" />
          <h2 className="text-2xl font-semibold">
            Resume Preview
          </h2>
        </div>

        <div className="border rounded-lg p-8 min-h-[400px] flex items-center justify-center text-gray-400">
          Resume preview will appear here after generation.
        </div>
      </div>
    </div>
  );
};

export default ResumeGenerator;