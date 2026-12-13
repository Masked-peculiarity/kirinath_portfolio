export default function Footer() {
  return (
    <footer className="border-t-[3px] border-ink px-5 py-8 text-center font-mono text-sm">
      © {new Date().getFullYear()} Kirinath K. Built with React, Tailwind and Motion.
    </footer>
  );
}
