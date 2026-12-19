
import Link from "next/link";
import { UserRound, Mail, LockKeyhole } from "lucide-react";

const Page = () => {
  return (
    <main className="Container flex min-h-[75vh] items-center justify-center py-14 sm:py-20">
      <div className="w-full max-w-md">
        {/* Heading */}
        <div className="mb-9 text-center">
          <span className="text-xs font-semibold uppercase tracking-[3px] text-[#78968A]">
            Join Our Community
          </span>

          <h1 className="mt-3 text-3xl font-bold uppercase tracking-wide text-[#203B39]">
            Create Account
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            Enter your information below to create your account.
          </p>
        </div>

        {/* Registration Form */}
        <form className="flex flex-col gap-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#203B39]">
                First Name
              </label>
              <div className="flex items-center border border-gray-200 transition focus-within:border-[#203B39]">
                <UserRound className="ml-4 shrink-0 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="First name"
                  className="w-full min-w-0 bg-transparent px-3 py-3.5 text-sm outline-none placeholder:text-gray-400"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#203B39]">
                Last Name
              </label>
              <div className="flex items-center border border-gray-200 transition focus-within:border-[#203B39]">
                <UserRound className="ml-4 shrink-0 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Last name"
                  className="w-full min-w-0 bg-transparent px-3 py-3.5 text-sm outline-none placeholder:text-gray-400"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#203B39]">
              Email Address
            </label>
            <div className="flex items-center border border-gray-200 transition focus-within:border-[#203B39]">
              <Mail className="ml-4 shrink-0 text-gray-400" size={18} />
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-transparent px-3 py-3.5 text-sm outline-none placeholder:text-gray-400"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#203B39]">
              Password
            </label>
            <div className="flex items-center border border-gray-200 transition focus-within:border-[#203B39]">
              <LockKeyhole className="ml-4 shrink-0 text-gray-400" size={18} />
              <input
                type="password"
                placeholder="Create a password"
                className="w-full bg-transparent px-3 py-3.5 text-sm outline-none placeholder:text-gray-400"
              />
            </div>
          </div>

          <button
            type="submit"
            className="group relative mt-1 overflow-hidden rounded-full border border-[#203B39] px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-white transition duration-300"
          >
            <span className="relative z-10 transition-colors duration-300 group-hover:text-[#203B39]">
              Create Account
            </span>
            <span className="absolute inset-0 bg-[#203B39] transition-transform duration-300 ease-in-out group-hover:translate-y-full" />
          </button>

          {/* Login Link */}
          <div className="mt-3 border-t border-gray-100 pt-6 text-center">
            <p className="text-sm text-gray-500">
              Already have an account?{" "}
              <Link
                href="/account/login"
                className="font-semibold text-[#203B39] underline underline-offset-4 transition hover:text-[#78968A]"
              >
                Login
              </Link>
            </p>
          </div>
        </form>
      </div>
    </main>
  );
};

export default Page;
