import Signature from "./Signature";

export default function Footer() {
  return (
    <footer className="bg-[#21140c] text-white">
      <div className="wrap flex flex-wrap items-center justify-between gap-6 py-10">
        <Signature className="h-14 w-auto" />
        <p className="text-[#d6c2ab]">Made by Tejas</p>
        <a className="link" href="#top">
          Back to top
        </a>
      </div>
    </footer>
  );
}
