import { Settings, User, DollarSign, Scale } from 'lucide-react';

const Slide10 = () => {
  return (
    <div className="max-w-6xl mx-auto">
      {/* Title */}
      <h2 className="text-3xl font-bold uppercase text-center mb-10">
        BARRIERS TO MAINSTREAM ADOPTION
      </h2>

      {/* 2x2 Grid of Challenges */}
      <div className="grid grid-cols-2 gap-6">
        {/* Card 1 */}
        <div className="border-4 border-black bg-white p-6">
          <Settings size={48} strokeWidth={2} color="#000000" className="mb-4" />
          <h3 className="text-xl font-bold uppercase mb-3">TECHNICAL</h3>
          <ul className="space-y-2">
            <li className="flex gap-2">
              <span>•</span>
              <span>Blockchain scalability (15 TPS limit)</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>High gas fees</span>
            </li>
          </ul>
        </div>

        {/* Card 2 */}
        <div className="border-4 border-black bg-white p-6">
          <User size={48} strokeWidth={2} color="#000000" className="mb-4" />
          <h3 className="text-xl font-bold uppercase mb-3">USER EXPERIENCE</h3>
          <ul className="space-y-2">
            <li className="flex gap-2">
              <span>•</span>
              <span>Complex wallet setup</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>Confusing terminology</span>
            </li>
          </ul>
        </div>

        {/* Card 3 */}
        <div className="border-4 border-black bg-white p-6">
          <DollarSign size={48} strokeWidth={2} color="#000000" className="mb-4" />
          <h3 className="text-xl font-bold uppercase mb-3">ECONOMIC</h3>
          <ul className="space-y-2">
            <li className="flex gap-2">
              <span>•</span>
              <span>P2E sustainability</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>Market manipulation</span>
            </li>
          </ul>
        </div>

        {/* Card 4 */}
        <div className="border-4 border-black bg-white p-6">
          <Scale size={48} strokeWidth={2} color="#000000" className="mb-4" />
          <h3 className="text-xl font-bold uppercase mb-3">LEGAL</h3>
          <ul className="space-y-2">
            <li className="flex gap-2">
              <span>•</span>
              <span>IP ownership ambiguity</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>Gambling regulation</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Slide10;
