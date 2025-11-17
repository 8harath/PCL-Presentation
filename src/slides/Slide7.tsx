const Slide7 = () => {
  return (
    <div className="max-w-5xl mx-auto">
      {/* Title */}
      <h2 className="text-3xl font-bold uppercase text-center mb-2">
        KEY FINDING #1
      </h2>
      <p className="text-xl font-semibold text-center mb-8">
        ERC-1155: The Superior Gaming Standard
      </p>

      {/* Comparison Table */}
      <div className="border-4 border-black bg-white p-6">
        <table className="w-full">
          <thead>
            <tr className="border-b-4 border-black">
              <th className="text-left py-3 px-4 font-bold uppercase">FEATURE</th>
              <th className="text-center py-3 px-4 font-bold uppercase">ERC-721</th>
              <th className="text-center py-3 px-4 font-bold uppercase">ERC-1155</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b-2 border-black">
              <td className="py-3 px-4 font-semibold">Token Types</td>
              <td className="py-3 px-4 text-center">NFT only</td>
              <td className="py-3 px-4 text-center">Fungible + NFT + Semi</td>
            </tr>
            <tr className="border-b-2 border-black">
              <td className="py-3 px-4 font-semibold">Efficiency</td>
              <td className="py-3 px-4 text-center">Single transfers</td>
              <td className="py-3 px-4 text-center">Batch transfers</td>
            </tr>
            <tr className="border-b-2 border-black">
              <td className="py-3 px-4 font-semibold">Gas Costs</td>
              <td className="py-3 px-4 text-center">High</td>
              <td className="py-3 px-4 text-center">Low</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-semibold">Gaming Use</td>
              <td className="py-3 px-4 text-center">Poor</td>
              <td className="py-3 px-4 text-center">Optimal</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Conclusion */}
      <div className="mt-8 text-center">
        <p className="text-base font-semibold">
          CONCLUSION: ERC-1155 is purpose-built for gaming economies with superior efficiency
        </p>
      </div>
    </div>
  );
};

export default Slide7;
