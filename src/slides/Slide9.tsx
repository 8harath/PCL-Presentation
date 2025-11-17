const Slide9 = () => {
  return (
    <div className="max-w-5xl mx-auto">
      {/* Title */}
      <h2 className="text-3xl font-bold uppercase text-center mb-2">
        KEY FINDING #3
      </h2>
      <p className="text-xl font-semibold text-center mb-8">
        The CGDE Model: Centralized Gameplay, Decentralized Economy
      </p>

      {/* Two-tier stacked diagram */}
      <div className="space-y-6">
        {/* Off-Chain Layer */}
        <div className="border-4 border-black bg-white p-6">
          <h3 className="text-xl font-bold uppercase mb-4 pb-4 border-b-4 border-black">
            OFF-CHAIN (CENTRALIZED SERVER)
          </h3>
          <ul className="space-y-2">
            <li className="flex gap-2">
              <span>•</span>
              <span>Real-time gameplay</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>Physics simulation</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>Fast response (&lt;10ms)</span>
            </li>
          </ul>
        </div>

        {/* Bidirectional Arrow */}
        <div className="text-center text-4xl font-bold">↕</div>

        {/* On-Chain Layer */}
        <div className="border-4 border-black bg-white p-6">
          <h3 className="text-xl font-bold uppercase mb-4 pb-4 border-b-4 border-black">
            ON-CHAIN (BLOCKCHAIN)
          </h3>
          <ul className="space-y-2">
            <li className="flex gap-2">
              <span>•</span>
              <span>Asset ownership</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>Transaction ledger</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>Economic settlement</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Slide9;
