import { CONFIG } from "@/data/config";
import BackHome from "@/components/BackHome";

export default function NotFound() {
  return (
    <main className="flex flex-col items-center justify-center min-h-[85vh] px-4 py-16 text-center text-white">
      <p className="font-mono text-sm tracking-widest text-zinc-500 uppercase">
        Error 404
      </p>
      <h1 className="mt-3 text-5xl md:text-7xl font-extrabold tracking-tight">
        Page Not Found
      </h1>

      <div className="mt-10 flex flex-col md:flex-row items-center justify-center gap-8 max-w-3xl">
        <img
          src={CONFIG.AGRADIP_BUNNY_GIF}
          alt="Funny dancing bunny GIF"
          className="w-48 h-48 md:w-64 md:h-64 object-cover rounded-2xl border border-white/10 shadow-2xl"
        />
        <p className="text-lg md:text-xl text-zinc-400 max-w-sm leading-relaxed md:text-left">
          Oops! This page does not exist.
          <br />
          But don&apos;t worry gang, I am here to dance it out!
        </p>
      </div>

      <div className="mt-12">
        <BackHome />
      </div>
    </main>
  );
}
