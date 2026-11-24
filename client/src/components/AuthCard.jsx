export default function AuthCard({ title, intro, children }) {
  return (
    <div className="px-5 py-14 md:py-20">
      <div className="mx-auto max-w-md rounded-md border border-[#e3e5dd] bg-[#fbfbf8] p-6 sm:p-8">
        <h1 className="font-[Manrope,sans-serif] text-3xl font-bold tracking-[-0.055em]">{title}</h1>
        <p className="mb-6 mt-1.5 text-sm text-[#686e65]">{intro}</p>
        {children}
      </div>
    </div>
  );
}
