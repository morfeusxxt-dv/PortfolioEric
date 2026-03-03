export default function Footer() {
  return (
    <footer className="py-12 border-t border-black/5 dark:border-white/5 bg-white dark:bg-black text-center">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-[10px] uppercase tracking-widest text-slate-500 dark:text-slate-400">
          © {new Date().getFullYear()} Eric Correa. All Rights Reserved. Designed for Excellence.
        </p>
      </div>
    </footer>
  );
}
