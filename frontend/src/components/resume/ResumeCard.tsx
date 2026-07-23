import { Download, Eye, Trash2, FileText } from "lucide-react";

interface ResumeCardProps {
  company: string;
  role: string;
  ats: number;
  date: string;
}

const ResumeCard = ({
  company,
  role,
  ats,
  date,
}: ResumeCardProps) => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex justify-between">
        <div className="flex gap-4">
          <div className="bg-blue-100 p-4 rounded-xl">
            <FileText className="text-blue-600" />
          </div>

          <div>
            <h2 className="text-xl font-semibold">{role}</h2>

            <p className="text-gray-600">{company}</p>

            <p className="text-sm text-gray-400 mt-2">
              {date}
            </p>

            <span className="inline-block mt-3 bg-green-100 text-green-700 px-3 py-1 rounded-full">
              ATS {ats}%
            </span>
          </div>
        </div>

        <div className="flex gap-3">
          <button><Eye size={18} /></button>
          <button><Download size={18} /></button>
          <button><Trash2 size={18} /></button>
        </div>
      </div>
    </div>
  );
};

export default ResumeCard;