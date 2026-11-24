export default function ErrorPage() {
  return (
    <div className="grid min-h-screen place-items-center bg-[#f7f7f2] px-5 text-center font-[DM_Sans,sans-serif] text-[#17211a]">
      <div>
        <h1 className="font-[Manrope,sans-serif] text-4xl font-bold tracking-[-0.06em]">Something broke.</h1>
        <p className="mt-3 text-sm text-[#686e65]">Please reload the page and try again.</p>
        <button className="btn btn-neutral mt-6" onClick={() => window.location.reload()}>
          Reload
        </button>
      </div>
    </div>
  );
}
