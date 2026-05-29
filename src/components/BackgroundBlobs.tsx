export default function BackgroundBlobs() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-40 -top-40 h-[600px] w-[600px] animate-float rounded-full bg-teal-500/[0.04] blur-[150px]" />
      <div className="absolute -bottom-40 -right-40 h-[500px] w-[500px] animate-float-delayed rounded-full bg-cyan-500/[0.03] blur-[150px]" />
    </div>
  );
}
