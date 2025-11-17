const Slide5 = () => {
  return (
    <div className="max-w-5xl mx-auto">
      {/* Title */}
      <h2 className="text-3xl font-bold uppercase text-center mb-10">
        WHAT WE SET OUT TO DISCOVER
      </h2>

      {/* 3 Stacked Research Questions */}
      <div className="space-y-6">
        {/* Question 1 */}
        <div className="border-4 border-black bg-white p-6">
          <div className="flex gap-6">
            <div className="text-4xl font-bold">[1]</div>
            <div>
              <h3 className="text-xl font-bold uppercase mb-2">VERIFIABLE SCARCITY</h3>
              <p className="text-base leading-relaxed">
                How can we cryptographically prove and maintain digital asset rarity?
              </p>
            </div>
          </div>
        </div>

        {/* Question 2 */}
        <div className="border-4 border-black bg-white p-6">
          <div className="flex gap-6">
            <div className="text-4xl font-bold">[2]</div>
            <div>
              <h3 className="text-xl font-bold uppercase mb-2">ASSET LENDING</h3>
              <p className="text-base leading-relaxed">
                What smart contract models enable P2P rental without collateral?
              </p>
            </div>
          </div>
        </div>

        {/* Question 3 */}
        <div className="border-4 border-black bg-white p-6">
          <div className="flex gap-6">
            <div className="text-4xl font-bold">[3]</div>
            <div>
              <h3 className="text-xl font-bold uppercase mb-2">INTEGRATION</h3>
              <p className="text-base leading-relaxed">
                How do we integrate blockchain with AAA game performance?
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Slide5;
