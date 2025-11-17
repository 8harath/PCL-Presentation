import { Lock, AlertTriangle, User, Ban } from 'lucide-react';

const Slide3 = () => {
  return (
    <div className="max-w-6xl mx-auto">
      {/* Title */}
      <h2 className="text-3xl font-bold uppercase text-center mb-10">
        THE CHALLENGE: CENTRALIZED GAMING ECONOMIES
      </h2>

      {/* 2x2 Grid of Problem Cards */}
      <div className="grid grid-cols-2 gap-6">
        {/* Card 1 */}
        <div className="border-4 border-black bg-white p-6">
          <Lock size={48} strokeWidth={2} color="#000000" className="mb-4" />
          <h3 className="text-xl font-bold uppercase mb-3">NO TRUE OWNERSHIP</h3>
          <p className="text-base leading-relaxed">
            Players hold revocable licenses, not assets
          </p>
        </div>

        {/* Card 2 */}
        <div className="border-4 border-black bg-white p-6">
          <AlertTriangle size={48} strokeWidth={2} color="#000000" className="mb-4" />
          <h3 className="text-xl font-bold uppercase mb-3">SINGLE POINT OF FAILURE</h3>
          <p className="text-base leading-relaxed">
            Vulnerable to hacks and server shutdowns
          </p>
        </div>

        {/* Card 3 */}
        <div className="border-4 border-black bg-white p-6">
          <User size={48} strokeWidth={2} color="#000000" className="mb-4" />
          <h3 className="text-xl font-bold uppercase mb-3">DEVELOPER CONTROL</h3>
          <p className="text-base leading-relaxed">
            Unilateral asset manipulation power
          </p>
        </div>

        {/* Card 4 */}
        <div className="border-4 border-black bg-white p-6">
          <Ban size={48} strokeWidth={2} color="#000000" className="mb-4" />
          <h3 className="text-xl font-bold uppercase mb-3">NO SECONDARY MARKETS</h3>
          <p className="text-base leading-relaxed">
            Assets trapped in walled gardens
          </p>
        </div>
      </div>
    </div>
  );
};

export default Slide3;
