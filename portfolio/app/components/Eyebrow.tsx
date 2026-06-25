export default function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-3 flex items-center gap-2 font-mono text-[0.72rem] lowercase tracking-widest text-moss">
      <span className="inline-block h-[5px] w-[5px] rounded-full bg-moss" />
      {children}
    </div>
  );
}
