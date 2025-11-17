const Slide12 = () => {
  return (
    <div className="max-w-5xl mx-auto">
      {/* Title */}
      <h2 className="text-3xl font-bold uppercase text-center mb-10">
        WHAT WE'VE ACCOMPLISHED
      </h2>

      {/* Two large achievement cards */}
      <div className="space-y-6">
        {/* Review Paper */}
        <div className="border-4 border-black bg-white p-6">
          <h3 className="text-2xl font-bold uppercase mb-4 pb-4 border-b-4 border-black">
            REVIEW PAPER
          </h3>
          <div className="mb-4">
            <p className="text-lg font-bold mb-3">STATUS: COMPLETED ✓</p>
            <ul className="space-y-2">
              <li className="flex gap-2">
                <span>•</span>
                <span>13 pages, IEEE format</span>
              </li>
              <li className="flex gap-2">
                <span>•</span>
                <span>38 peer-reviewed references</span>
              </li>
              <li className="flex gap-2">
                <span>•</span>
                <span>Systematic literature analysis</span>
              </li>
              <li className="flex gap-2">
                <span>•</span>
                <span>Under journal review</span>
              </li>
            </ul>
          </div>
          {/* Text-based progress bar */}
          <div className="border-4 border-black p-2 font-mono text-sm">
            ████████████████████████████ 100%
          </div>
        </div>

        {/* Research Paper */}
        <div className="border-4 border-black bg-white p-6">
          <h3 className="text-2xl font-bold uppercase mb-4 pb-4 border-b-4 border-black">
            RESEARCH PAPER
          </h3>
          <div className="mb-4">
            <p className="text-lg font-bold mb-3">STATUS: IN PROGRESS</p>
            <ul className="space-y-2">
              <li className="flex gap-2">
                <span>•</span>
                <span>Comprehensive framework</span>
              </li>
              <li className="flex gap-2">
                <span>•</span>
                <span>Technical implementation details</span>
              </li>
              <li className="flex gap-2">
                <span>•</span>
                <span>Final revisions underway</span>
              </li>
            </ul>
          </div>
          {/* Text-based progress bar */}
          <div className="border-4 border-black p-2 font-mono text-sm">
            ████████████████████░░░░░░░░ 80-90%
          </div>
        </div>
      </div>
    </div>
  );
};

export default Slide12;
