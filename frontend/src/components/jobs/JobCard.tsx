import { MapPin, Building2, Bookmark } from "lucide-react";

interface JobCardProps {
  title: string;
  company: string;
  location: string;
  type: string;
}

const JobCard = ({
  title,
  company,
  location,
  type,
}: JobCardProps) => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition">
      <div className="flex justify-between">
        <div>
          <h2 className="text-xl font-semibold">{title}</h2>

          <div className="flex items-center gap-2 mt-3 text-gray-600">
            <Building2 size={18} />
            {company}
          </div>

          <div className="flex items-center gap-2 mt-2 text-gray-600">
            <MapPin size={18} />
            {location}
          </div>

          <span className="inline-block mt-4 bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
            {type}
          </span>
        </div>

        <button>
          <Bookmark />
        </button>
      </div>

      <div className="mt-6 flex gap-3">
        <button className="bg-blue-600 text-white px-5 py-2 rounded-lg">
          View
        </button>

        <button className="border px-5 py-2 rounded-lg">
          Save
        </button>
      </div>
    </div>
  );
};

export default JobCard;