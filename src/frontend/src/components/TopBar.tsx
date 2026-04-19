import { SiFacebook, SiX, SiYoutube } from "react-icons/si";

export function TopBar() {
  return (
    <div className="bg-navy-dark text-white/80 text-xs py-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="hidden sm:flex items-center gap-4">
          <span>
            ISO 9001:2015 Certified &nbsp;|&nbsp; AICTE Approved &nbsp;|&nbsp;
            Ministry of MSME Recognised
          </span>
        </div>
        <div className="flex items-center gap-2 ml-auto">
          <span className="hidden sm:inline text-white/40 text-xs mr-1">
            Follow us:
          </span>
          <a
            href="https://www.facebook.com/Nagaland-Tool-Room-Training-Centre-1107045646008412/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="flex items-center justify-center w-7 h-7 rounded bg-[#1877F2] text-white hover:opacity-90 transition-opacity"
          >
            <SiFacebook size={14} />
          </a>
          <a
            href="https://twitter.com/nttcweb"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter / X"
            className="flex items-center justify-center w-7 h-7 rounded bg-black text-white border border-white/20 hover:opacity-90 transition-opacity"
          >
            <SiX size={13} />
          </a>
          <a
            href="https://www.youtube.com/channel/UCJxfY2hZjoSDSrQ1aRXwXaQ"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="flex items-center justify-center w-7 h-7 rounded bg-[#FF0000] text-white hover:opacity-90 transition-opacity"
          >
            <SiYoutube size={15} />
          </a>
        </div>
      </div>
    </div>
  );
}
