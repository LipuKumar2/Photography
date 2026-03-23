const Footer = () => (
  <footer className="bg-[#0a0a0a] border-t border-amber-400/10 px-6 md:px-14 py-12 flex flex-wrap items-center justify-between gap-6">
    <a
      href="#home"
      className="text-lg font-semibold tracking-widest text-amber-300"
      style={{ fontFamily: "'Cormorant Garamond', serif" }}
    >
      Abhilash<em className="font-light text-amber-300/60 not-italic"> Photography</em>
    </a>
    <p className="text-xs text-white/30 tracking-widest">© 2024 Abhilash Photography. All rights reserved.</p>
    <p className="text-[10px] text-amber-500 tracking-[0.35em] uppercase">Crafted With Passion</p>
  </footer>
);

export default Footer;
