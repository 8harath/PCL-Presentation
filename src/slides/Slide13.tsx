const Slide13 = () => {
  return (
    <div className="max-w-5xl mx-auto">
      {/* Title */}
      <h2 className="text-3xl font-bold uppercase text-center mb-10">
        PUBLICATION ROADMAP
      </h2>

      {/* Timeline */}
      <div className="space-y-6">
        {/* Phase 1 */}
        <div className="border-4 border-black bg-white p-6">
          <h3 className="text-xl font-bold uppercase mb-4">
            CURRENT → Q1 2026
          </h3>
          <ul className="space-y-3">
            <li className="flex gap-3">
              <span>✓</span>
              <span>Review paper submitted to UGC CARE journals</span>
            </li>
            <li className="flex gap-3">
              <span>→</span>
              <span>Awaiting peer review feedback</span>
            </li>
          </ul>
        </div>

        {/* Arrow */}
        <div className="text-center text-4xl font-bold">↓</div>

        {/* Phase 2 */}
        <div className="border-4 border-black bg-white p-6">
          <h3 className="text-xl font-bold uppercase mb-4">
            Q1 → Q2 2026
          </h3>
          <ul className="space-y-3">
            <li className="flex gap-3">
              <span>→</span>
              <span>Complete research paper (final 10-20%)</span>
            </li>
            <li className="flex gap-3">
              <span>→</span>
              <span>Target: IEEE/ACM conferences</span>
            </li>
            <li className="flex gap-3">
              <span>→</span>
              <span>Explore Springer journal submissions</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Slide13;
