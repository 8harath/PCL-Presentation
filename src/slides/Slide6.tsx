const Slide6 = () => {
  return (
    <div className="max-w-4xl mx-auto">
      {/* Title */}
      <h2 className="text-3xl font-bold uppercase text-center mb-4">
        RESEARCH METHODOLOGY
      </h2>
      <p className="text-lg font-semibold text-center mb-10">
        Systematic Literature Review
      </p>

      {/* Vertical Flow Diagram */}
      <div className="flex flex-col items-center space-y-6">
        {/* Step 1 */}
        <div className="border-4 border-black bg-white p-6 w-full max-w-md text-center">
          <h3 className="text-lg font-bold uppercase mb-2">SEARCH STRATEGY</h3>
          <p className="text-base">IEEE · ACM · Springer</p>
          <p className="text-base">2023-2025</p>
        </div>

        {/* Arrow */}
        <div className="text-4xl font-bold">↓</div>

        {/* Step 2 */}
        <div className="border-4 border-black bg-white p-6 w-full max-w-md text-center">
          <h3 className="text-lg font-bold uppercase mb-2">INITIAL SCREENING</h3>
          <p className="text-base">127 papers identified</p>
        </div>

        {/* Arrow */}
        <div className="text-4xl font-bold">↓</div>

        {/* Step 3 */}
        <div className="border-4 border-black bg-white p-6 w-full max-w-md text-center">
          <h3 className="text-lg font-bold uppercase mb-2">INCLUSION CRITERIA</h3>
          <p className="text-base">Empirical data</p>
          <p className="text-base">Technical frameworks</p>
        </div>

        {/* Arrow */}
        <div className="text-4xl font-bold">↓</div>

        {/* Step 4 */}
        <div className="border-4 border-black bg-white p-6 w-full max-w-md text-center">
          <h3 className="text-lg font-bold uppercase mb-2">FINAL CORPUS</h3>
          <p className="text-base">35 high-impact sources</p>
        </div>
      </div>
    </div>
  );
};

export default Slide6;
