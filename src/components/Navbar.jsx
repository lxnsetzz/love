const Navbar = ({ onReset }) => {
  return (
    <nav className="w-full px-5 py-4 flex items-center justify-between border-b border-white/5 z-30 shrink-0">
      <button
        onClick={onReset}
        className="font-display text-lg italic text-rose-300/90 hover:text-rose-300 transition-colors active:opacity-70 cursor-pointer"
        style={{ WebkitTapHighlightColor: 'transparent' }}
      >
        Для моей любимой 💗
      </button>
      <p className="font-display text-sm italic text-rose-300/50">
        Люблю тебя 💕
      </p>
    </nav>
  );
};

export default Navbar;
