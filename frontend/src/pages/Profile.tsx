import { UserCircle, Mail, Phone, MapPin, Briefcase, GraduationCap } from "lucide-react";

const Profile = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">My Profile</h1>
        <p className="text-gray-500 mt-2">
          Manage your personal information and career details.
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-8">
        <div className="flex items-center gap-6">
          <UserCircle size={90} className="text-blue-600" />

          <div>
            <h2 className="text-2xl font-bold">Hemanth Kumar Banka</h2>
            <p className="text-gray-500">Software Engineer</p>

            <button className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700">
              Edit Profile
            </button>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">

        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-semibold mb-5">Contact Information</h2>

          <div className="space-y-5">

            <div className="flex items-center gap-3">
              <Mail className="text-blue-600" />
              <span>hemanth@example.com</span>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="text-blue-600" />
              <span>+91 9876543210</span>
            </div>

            <div className="flex items-center gap-3">
              <MapPin className="text-blue-600" />
              <span>Hyderabad, India</span>
            </div>

          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-semibold mb-5">Professional Details</h2>

          <div className="space-y-5">

            <div className="flex items-center gap-3">
              <Briefcase className="text-blue-600" />
              <span>Backend Developer</span>
            </div>

            <div className="flex items-center gap-3">
              <GraduationCap className="text-blue-600" />
              <span>B.Tech - Computer Science</span>
            </div>

          </div>
        </div>

      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-semibold mb-4">Skills</h2>

        <div className="flex flex-wrap gap-3">
          {[
            "Java",
            "Spring Boot",
            "Node.js",
            "React",
            "TypeScript",
            "MySQL",
            "MongoDB",
            "AWS",
            "Docker",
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

export default Profile;