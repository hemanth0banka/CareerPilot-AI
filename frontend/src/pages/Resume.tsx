import { useState } from "react";
import { uploadResume } from "../services/resume.service";

const Resume = () => {
  const [file, setFile] = useState<File | null>(null);

  const handleUpload = async () => {
    if (!file) return;

    try {
      await uploadResume(file);
      alert("Resume uploaded successfully!");
    } catch (err: any) {
      alert(err.response?.data?.message || "Upload failed");
    }
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold mb-6">
        Master Resume
      </h1>

      <input
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={(e) => {
          if (e.target.files?.length) {
            setFile(e.target.files[0]);
          }
        }}
      />

      {file && (
        <p className="mt-4">
          Selected: <strong>{file.name}</strong>
        </p>
      )}

      <button
        onClick={handleUpload}
        className="mt-6 bg-blue-600 text-white px-5 py-2 rounded"
      >
        Upload Resume
      </button>
    </div>
  );
};

export default Resume;