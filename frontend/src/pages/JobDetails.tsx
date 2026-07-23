import {
  Building2,
  MapPin,
  Clock,
  DollarSign,
  Bookmark,
} from "lucide-react";

const JobDetails = () => {
  return (
    <div className="space-y-8">
      {/* Header */}

      <div className="bg-white rounded-xl shadow-sm p-8">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold">
              Backend Software Engineer
            </h1>

            <div className="flex flex-wrap gap-6 mt-6 text-gray-600">
              <div className="flex items-center gap-2">
                <Building2 size={18} />
                Google
              </div>

              <div className="flex items-center gap-2">
                <MapPin size={18} />
                Hyderabad
              </div>

              <div className="flex items-center gap-2">
                <Clock size={18} />
                Full Time
              </div>

              <div className="flex items-center gap-2">
                <DollarSign size={18} />
                ₹25–40 LPA
              </div>
            </div>
          </div>

          <button className="border rounded-lg px-4 py-3 hover:bg-gray-100">
            <Bookmark size={20} />
          </button>
        </div>

        <div className="flex gap-4 mt-8">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
            Apply Now
          </button>

          <button className="border px-6 py-3 rounded-lg hover:bg-gray-100">
            Save Job
          </button>
        </div>
      </div>

      {/* Job Description */}

      <div className="bg-white rounded-xl shadow-sm p-8">
        <h2 className="text-2xl font-semibold mb-4">
          Job Description
        </h2>

        <p className="text-gray-600 leading-8">
          We are looking for a Backend Software Engineer with experience
          in Java, Spring Boot, REST APIs, SQL databases, distributed
          systems, and cloud technologies. You will work with a highly
          collaborative engineering team to build scalable backend
          services powering millions of users.
        </p>
      </div>

      {/* Responsibilities */}

      <div className="bg-white rounded-xl shadow-sm p-8">
        <h2 className="text-2xl font-semibold mb-5">
          Responsibilities
        </h2>

        <ul className="space-y-3 list-disc list-inside text-gray-600">
          <li>Design scalable backend services.</li>
          <li>Develop REST APIs.</li>
          <li>Optimize SQL queries.</li>
          <li>Participate in code reviews.</li>
          <li>Write unit and integration tests.</li>
          <li>Collaborate with frontend developers.</li>
        </ul>
      </div>

      {/* Skills */}

      <div className="bg-white rounded-xl shadow-sm p-8">
        <h2 className="text-2xl font-semibold mb-5">
          Required Skills
        </h2>

        <div className="flex flex-wrap gap-3">
          {[
            "Java",
            "Spring Boot",
            "REST API",
            "MySQL",
            "MongoDB",
            "Docker",
            "AWS",
            "Git",
          ].map((skill) => (
            <span
              key={skill}
              className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default JobDetails;