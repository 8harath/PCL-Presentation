const Slide1 = () => {
  return (
    <div className="text-center max-w-5xl mx-auto py-12">
      {/* Title Box */}
      <div className="border-4 border-black bg-white p-8 mb-8">
        <h1 className="text-5xl font-bold uppercase leading-tight">
          BLOCKCHAIN INTEGRATION
          <br />
          IN GAMING ECOSYSTEMS
        </h1>
      </div>

      {/* Subtitle Box */}
      <div className="border-4 border-black bg-white p-6 mb-12">
        <p className="text-2xl font-bold">Research Progress Report</p>
        <p className="text-xl mt-2">Semester 4 → Semester 5</p>
      </div>

      {/* Team Names */}
      <div className="mb-8">
        <p className="text-lg font-semibold">
          BHARATH K · SURAJ SHENOY · AVANI SINGH
          <br />
          TANUSHKA JAIN · SWAMY SAMARTHA
        </p>
      </div>

      {/* Institution Info */}
      <div className="space-y-2">
        <p className="text-base font-bold uppercase">JAIN UNIVERSITY</p>
        <p className="text-sm">Computer Science & Engineering</p>
        <p className="text-sm">November 2025</p>
      </div>
    </div>
  );
};

export default Slide1;
