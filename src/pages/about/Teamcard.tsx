import { Twitter, Facebook, Linkedin } from "lucide-react";

interface TeamMember {
  image: string;
  name: string;
  role: string;
}

interface TeamCardProps {
  member: TeamMember;
}

const TeamCard = ({ member }: TeamCardProps) => {
  return (
    <div className="transform hover:-translate-y-4 transition-all duration-300">
      <div className="relative">
        {/* Avatar */}
        <div className="w-40 h-40 mx-auto mb-8 rounded-full  flex items-center justify-center text-7xl ">
          <img
            src={member.image}
            className="w-40 h-40 mx-auto mb-8 rounded-full bg-gradient-to-br from-white to-gray-100 shadow-2xl flex items-center justify-center text-7xl border-4 border-white "
          />
        </div>

        {/* Card */}
        <div className="bg-gradient-to-br from-orange-100 to-pink-100 rounded-2xl p-6 text-center shadow-xl -mt-20 pt-24">
          <h3 className="text-xl font-bold text-pink-600 mb-2">
            {member.name}
          </h3>

          <p className="text-gray-600 text-sm uppercase tracking-wide mb-4">
            {member.role}
          </p>

          <div className="flex justify-center space-x-2">
            <button className="w-10 h-10 rounded-full border-2 border-pink-400 text-pink-400 flex items-center justify-center hover:bg-pink-400 hover:text-white transition-all duration-300 transform hover:scale-110">
              <Twitter size={16} />
            </button>

            <button className="w-10 h-10 rounded-full border-2 border-pink-400 text-pink-400 flex items-center justify-center hover:bg-pink-400 hover:text-white transition-all duration-300 transform hover:scale-110">
              <Facebook size={16} />
            </button>

            <button className="w-10 h-10 rounded-full border-2 border-pink-400 text-pink-400 flex items-center justify-center hover:bg-pink-400 hover:text-white transition-all duration-300 transform hover:scale-110">
              <Linkedin size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamCard;
