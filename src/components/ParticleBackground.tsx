const ParticleBackground = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Minimal grid pattern for Neo-brutalism */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(0deg, transparent 24%, rgba(0, 0, 0, 1) 25%, rgba(0, 0, 0, 1) 26%, transparent 27%, transparent 74%, rgba(0, 0, 0, 1) 75%, rgba(0, 0, 0, 1) 76%, transparent 77%, transparent),
            linear-gradient(90deg, transparent 24%, rgba(0, 0, 0, 1) 25%, rgba(0, 0, 0, 1) 26%, transparent 27%, transparent 74%, rgba(0, 0, 0, 1) 75%, rgba(0, 0, 0, 1) 76%, transparent 77%, transparent)
          `,
          backgroundSize: '80px 80px'
        }}
      />
    </div>
  );
};

export default ParticleBackground;
