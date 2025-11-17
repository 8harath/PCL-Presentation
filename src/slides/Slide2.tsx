const Slide2 = () => {
  return (
    <div className="max-w-6xl mx-auto">
      {/* Title */}
      <h2 className="text-4xl font-bold uppercase text-center mb-12">
        OUR RESEARCH JOURNEY
      </h2>

      {/* Two-column layout */}
      <div className="grid grid-cols-2 gap-8">
        {/* Semester 4 (Previous) */}
        <div className="border-4 border-black bg-white">
          <div className="p-6">
            <div className="mb-6 pb-4 border-b-4 border-black">
              <h3 className="text-2xl font-bold uppercase">SEMESTER 4</h3>
              <p className="text-sm font-semibold mt-1">(PREVIOUS)</p>
            </div>
            <ul className="space-y-3">
              <li className="flex gap-3">
                <span>•</span>
                <span>Initial exploration</span>
              </li>
              <li className="flex gap-3">
                <span>•</span>
                <span>Literature collection</span>
              </li>
              <li className="flex gap-3">
                <span>•</span>
                <span>Concept ideation</span>
              </li>
              <li className="flex gap-3">
                <span>•</span>
                <span>Framework planning</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Semester 5 (Current) */}
        <div className="border-4 border-black bg-white">
          <div className="p-6">
            <div className="mb-6 pb-4 border-b-4 border-black">
              <h3 className="text-2xl font-bold uppercase">SEMESTER 5</h3>
              <p className="text-sm font-semibold mt-1">(CURRENT)</p>
            </div>
            <ul className="space-y-3">
              <li className="flex gap-3">
                <span>✓</span>
                <span>Review paper completed</span>
              </li>
              <li className="flex gap-3">
                <span>✓</span>
                <span>Under journal submission</span>
              </li>
              <li className="flex gap-3">
                <span>✓</span>
                <span>Research paper 80-90%</span>
              </li>
              <li className="flex gap-3">
                <span>→</span>
                <span>Publication in progress</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Slide2;
