import { Key, Network, ArrowLeftRight, CheckCircle } from 'lucide-react';

const Slide4 = () => {
  return (
    <div className="max-w-6xl mx-auto">
      {/* Title */}
      <h2 className="text-3xl font-bold uppercase text-center mb-10">
        BLOCKCHAIN: THE GAME CHANGER
      </h2>

      {/* 2x2 Grid of Solution Cards */}
      <div className="grid grid-cols-2 gap-6">
        {/* Card 1 */}
        <div className="border-4 border-black bg-white p-6">
          <Key size={48} strokeWidth={2} color="#000000" className="mb-4" />
          <h3 className="text-xl font-bold uppercase mb-3">TRUE OWNERSHIP</h3>
          <p className="text-base leading-relaxed">
            NFTs provide cryptographic proof of asset ownership
          </p>
        </div>

        {/* Card 2 */}
        <div className="border-4 border-black bg-white p-6">
          <Network size={48} strokeWidth={2} color="#000000" className="mb-4" />
          <h3 className="text-xl font-bold uppercase mb-3">DECENTRALIZATION</h3>
          <p className="text-base leading-relaxed">
            Distributed ledger eliminates single points of failure
          </p>
        </div>

        {/* Card 3 */}
        <div className="border-4 border-black bg-white p-6">
          <ArrowLeftRight size={48} strokeWidth={2} color="#000000" className="mb-4" />
          <h3 className="text-xl font-bold uppercase mb-3">OPEN MARKETS</h3>
          <p className="text-base leading-relaxed">
            Peer-to-peer trading and asset lending
          </p>
        </div>

        {/* Card 4 */}
        <div className="border-4 border-black bg-white p-6">
          <CheckCircle size={48} strokeWidth={2} color="#000000" className="mb-4" />
          <h3 className="text-xl font-bold uppercase mb-3">TRANSPARENCY</h3>
          <p className="text-base leading-relaxed">
            Verifiable scarcity and provenance
          </p>
        </div>
      </div>
    </div>
  );
};

export default Slide4;
