const Slide8 = () => {
  return (
    <div className="max-w-6xl mx-auto">
      {/* Title */}
      <h2 className="text-3xl font-bold uppercase text-center mb-2">
        KEY FINDING #2
      </h2>
      <p className="text-xl font-semibold text-center mb-8">
        EIP-4907: Enabling True NFT Rentals
      </p>

      {/* Two-column comparison */}
      <div className="grid grid-cols-2 gap-8">
        {/* DeFi Lending (Problem) */}
        <div className="border-4 border-black bg-white p-6">
          <h3 className="text-xl font-bold uppercase mb-4">
            DEFI LENDING<br />(COLLATERALIZED)
          </h3>
          <div className="mb-4 font-bold">PROBLEM:</div>
          <ul className="space-y-3">
            <li className="flex gap-2">
              <span>•</span>
              <span>Assets locked in escrow</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>Cannot use during loan</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>For capital, not utility</span>
            </li>
          </ul>
        </div>

        {/* EIP-4907 (Solution) */}
        <div className="border-4 border-black bg-white p-6">
          <h3 className="text-xl font-bold uppercase mb-4">
            EIP-4907<br />(DELEGATION)
          </h3>
          <div className="mb-4 font-bold">SOLUTION:</div>
          <ul className="space-y-3">
            <li className="flex gap-2">
              <span>•</span>
              <span>Dual roles: Owner + User</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>Temporary delegation</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>Automatic expiration</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>Asset never leaves wallet</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Slide8;
