import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#080808] text-white flex items-center justify-center px-6">
      <div className="text-center">
        <div className="text-7xl font-bold text-gradient-red tracking-tight">404</div>
        <p className="mt-4 text-white/60">This page took a detour.</p>
        <Link href="/" className="mt-8 inline-flex px-6 py-3 rounded-full bg-[#FF4D5A] hover:bg-[#ff3b4a] text-white font-medium transition">
          Back home
        </Link>
      </div>
    </main>
  );
}
