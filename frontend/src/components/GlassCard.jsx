export default function GlassCard({ children }) {
  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-xl hover:shadow-cyan-500/30 hover:-translate-y-1 transition duration-300">
      {children}
    </div>
  );
}