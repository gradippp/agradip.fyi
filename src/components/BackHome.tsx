import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";

export default function BackHome() {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-zinc-300 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:text-white"
    >
      <FontAwesomeIcon
        icon={faArrowLeft}
        className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-x-0.5"
      />
      Back to Home
    </Link>
  );
}
