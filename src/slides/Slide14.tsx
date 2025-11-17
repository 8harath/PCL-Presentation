const Slide14 = () => {
  return (
    <div className="max-w-6xl mx-auto">
      {/* Title */}
      <h2 className="text-3xl font-bold uppercase text-center mb-10">
        MOVING FORWARD: OUR ACTION PLAN
      </h2>

      {/* Three stacked sections */}
      <div className="space-y-6">
        {/* Immediate */}
        <div className="border-4 border-black bg-white p-6">
          <h3 className="text-xl font-bold uppercase mb-4 pb-4 border-b-4 border-black">
            IMMEDIATE (NEXT 2-4 WEEKS)
          </h3>
          <ul className="space-y-2">
            <li className="flex gap-2">
              <span>•</span>
              <span>Finalize research paper content</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>Implement proof-of-concept prototype</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>Prepare conference presentation</span>
            </li>
          </ul>
        </div>

        {/* Short-term */}
        <div className="border-4 border-black bg-white p-6">
          <h3 className="text-xl font-bold uppercase mb-4 pb-4 border-b-4 border-black">
            SHORT-TERM (2-3 MONTHS)
          </h3>
          <ul className="space-y-2">
            <li className="flex gap-2">
              <span>•</span>
              <span>Address journal review feedback</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>Submit to target conferences</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>Expand experimental validation</span>
            </li>
          </ul>
        </div>

        {/* Long-term */}
        <div className="border-4 border-black bg-white p-6">
          <h3 className="text-xl font-bold uppercase mb-4 pb-4 border-b-4 border-black">
            LONG-TERM (3-6 MONTHS)
          </h3>
          <ul className="space-y-2">
            <li className="flex gap-2">
              <span>•</span>
              <span>Publish findings</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>Contribute to open-source</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>Explore industry collaborations</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Slide14;
