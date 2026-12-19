
"use client";

const Loading = () => {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-white">
      <div className="flex flex-col items-center">
        {/* Spinner */}
        <div className="relative flex h-14 w-14 items-center justify-center">
          <div className="absolute inset-0 rounded-full border-[3px] border-[#203B39]/10" />
          <div className="absolute inset-0 animate-spin rounded-full border-[3px] border-transparent border-t-[#203B39]" />
          <div className="h-2 w-2 rounded-full bg-[#203B39]" />
        </div>

        {/* Loading Text */}
        <p className="mt-6 text-xs font-semibold uppercase tracking-[3px] text-[#203B39]">
          Loading
        </p>

        <div className="mt-3 h-1 w-20 overflow-hidden rounded-full bg-[#203B39]/10">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-[#203B39]" />
        </div>
      </div>
    </div>
  );
};

export default Loading;
