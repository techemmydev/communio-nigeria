import { BookOpen } from "lucide-react";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#0b2e20] text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-white/10 text-[#e7c66f]">
              <BookOpen />
            </span>
            <span className="font-display text-lg font-bold">
              Communio Nigeria
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-6 text-white/65">
            United in Christ. Connected in formation. A community for Catholic
            seminarians across Nigeria.
          </p>
        </div>
        <div>
          <h3 className="font-semibold">Explore</h3>
          <div className="mt-4 flex flex-col gap-3 text-sm text-white/70">
            <a href="#about">About us</a>
            <a href="#community">Community</a>
            <a href="#events">Events</a>
          </div>
        </div>
        <div>
          <h3 className="font-semibold">Support</h3>
          <div className="mt-4 flex flex-col gap-3 text-sm text-white/70">
            <a href="#join">Contact</a>
            <a href="#join">Community guidelines</a>
            <a href="#join">Privacy</a>
          </div>
        </div>
        <div>
          <h3 className="font-semibold">Follow the community</h3>
          <div className="mt-4 flex gap-3">
            <a
              aria-label="Facebook"
              href="#"
              className="rounded-full bg-white/10 p-2.5 hover:bg-white/20"
            >
              <FaFacebook size={17} />
            </a>
            <a
              aria-label="Instagram"
              href="#"
              className="rounded-full bg-white/10 p-2.5 hover:bg-white/20"
            >
              <FaInstagram size={17} />
            </a>
            <a
              aria-label="LinkedIn"
              href="#"
              className="rounded-full bg-white/10 p-2.5 hover:bg-white/20"
            >
              <FaLinkedin size={17} />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-white/50 sm:flex-row sm:justify-between lg:px-8">
          <span>
            © {new Date().getFullYear()} Communio Nigeria. All rights reserved.
          </span>
          <span>Faith · Formation · Fraternity</span>
        </div>
      </div>
    </footer>
  );
}
