const Slide11 = () => {
  return (
    <div className="max-w-5xl mx-auto">
      {/* Title */}
      <h2 className="text-3xl font-bold uppercase text-center mb-10">
        WHERE MORE RESEARCH IS NEEDED
      </h2>

      {/* 4 Stacked Research Gaps */}
      <div className="space-y-4">
        {/* Gap 1 */}
        <div className="border-4 border-black bg-white p-5">
          <h3 className="text-lg font-bold uppercase mb-2">GAP 1: TECHNICAL INTEGRATION</h3>
          <p className="text-base">
            Standardized APIs for blockchain-game server communication
          </p>
        </div>

        {/* Gap 2 */}
        <div className="border-4 border-black bg-white p-5">
          <h3 className="text-lg font-bold uppercase mb-2">GAP 2: ECONOMIC MODELS</h3>
          <p className="text-base">
            Prescriptive rarity frameworks that prevent manipulation
          </p>
        </div>

        {/* Gap 3 */}
        <div className="border-4 border-black bg-white p-5">
          <h3 className="text-lg font-bold uppercase mb-2">GAP 3: LEGAL FRAMEWORKS</h3>
          <p className="text-base">
            Clear distinction between utility assets vs. securities
          </p>
        </div>

        {/* Gap 4 */}
        <div className="border-4 border-black bg-white p-5">
          <h3 className="text-lg font-bold uppercase mb-2">GAP 4: UX INFRASTRUCTURE</h3>
          <p className="text-base">
            Hybrid custodial wallets (Web2 UX + Web3 ownership)
          </p>
        </div>
      </div>
    </div>
  );
};

export default Slide11;
