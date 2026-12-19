import { Calendar, Info, CheckCircle2 } from "lucide-react";

const Page = () => {
  return (
    <main className="min-h-screen bg-[#f8fafc]">
      {/* Hero */}
      <section className="border-b border-gray-200 bg-white">
        <div className="Container mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1E3735]/10">
              <Info className="h-6 w-6 text-[#1E3735]" />
            </div>

            <p className="mt-5 text-xs font-bold uppercase tracking-[3px] text-[#1E3735]">
              Get to Know Us
            </p>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              A Little About Our Store
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
              More than just a shopping destination. We are here to make your
              everyday shopping simple, enjoyable, and worthwhile.
            </p>

            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-400">
              <Calendar className="h-4 w-4" />
              <span>Last updated November 21, 2026</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="Container mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[240px_1fr] lg:gap-12">
          {/* Sidebar */}
          <aside className="h-fit rounded-xl border border-gray-200 bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
              On This Page
            </p>

            <nav className="mt-4 space-y-3 text-sm">
              {[
                ["Welcome", "#welcome"],
                ["Our Mission", "#mission"],
                ["Why Choose Us", "#why-us"],
                ["Our Commitment", "#commitment"],
                ["Contact Us", "#contact"],
              ].map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  className="block text-gray-500 transition hover:text-[#1E3735]"
                >
                  {label}
                </a>
              ))}
            </nav>
          </aside>

          {/* Article */}
          <article className="min-w-0 rounded-xl border border-gray-200 bg-white p-5 sm:p-8 lg:p-10">
            {/* Welcome */}
            <section id="welcome" className="scroll-mt-8">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1E3735]">
                01 — Who We Are
              </span>

              <h2 className="mt-3 text-2xl font-bold tracking-tight text-gray-900">
                Welcome to YourStore
              </h2>

              <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-[15px]">
                Welcome to <strong className="text-gray-900">YourStore</strong>,
                your destination for quality products, modern styles, and a
                convenient online shopping experience. We believe shopping
                should be simple, enjoyable, and accessible to everyone.
              </p>

              <p className="mt-3 text-sm leading-7 text-gray-600 sm:text-[15px]">
                Our goal is to bring you carefully selected products that
                combine quality, style, and value. Whether you are looking for
                everyday essentials or something special, we are here to help
                you find exactly what you need.
              </p>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* Mission */}
            <section id="mission" className="scroll-mt-8">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1E3735]">
                02 — Our Purpose
              </span>

              <h2 className="mt-3 text-xl font-bold text-gray-900">
                Our Mission
              </h2>

              <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-[15px]">
                Our mission is to make online shopping easier and more reliable
                by offering quality products, fair prices, and excellent
                customer service. We continuously work to improve your
                shopping experience and make every order worthwhile.
              </p>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* Why Choose Us */}
            <section id="why-us" className="scroll-mt-8">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1E3735]">
                03 — Why Choose Us
              </span>

              <h2 className="mt-3 text-xl font-bold text-gray-900">
                Shopping With Confidence
              </h2>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                We focus on the little things that make a big difference in
                your shopping experience.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  {
                    title: "Quality Products",
                    text: "Carefully selected products that meet our standards.",
                  },
                  {
                    title: "Affordable Prices",
                    text: "Great value without compromising on quality.",
                  },
                  {
                    title: "Reliable Delivery",
                    text: "Safe and convenient delivery right to your door.",
                  },
                  {
                    title: "Customer Support",
                    text: "Friendly assistance whenever you need help.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-lg border border-gray-100 bg-gray-50/70 p-4"
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1E3735]" />
                      <h3 className="text-sm font-semibold text-gray-900">
                        {item.title}
                      </h3>
                    </div>

                    <p className="mt-2 pl-6 text-xs leading-6 text-gray-500">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* Commitment */}
            <section id="commitment" className="scroll-mt-8">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1E3735]">
                04 — Our Promise
              </span>

              <h2 className="mt-3 text-xl font-bold text-gray-900">
                Our Commitment to You
              </h2>

              <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-[15px]">
                We are committed to building trust with every customer. From
                browsing our products to receiving your order, we want every
                step to feel smooth, transparent, and reliable.
              </p>

              <blockquote className="mt-5 rounded-r-lg border-l-4 border-[#1E3735] bg-[#1E3735]/5 px-5 py-4">
                <p className="text-sm font-medium italic leading-7 text-gray-700">
                  Your trust inspires us to do better every day. Thank you
                  for choosing us and being part of our journey.
                </p>
              </blockquote>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* Contact */}
            <section id="contact" className="scroll-mt-8">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1E3735]">
                05 — Stay Connected
              </span>

              <h2 className="mt-3 text-xl font-bold text-gray-900">
                Thank You for Shopping With Us
              </h2>

              <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-[15px]">
                We truly appreciate your support. We look forward to serving
                you and making your shopping experience better with every
                visit.
              </p>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                Have a question? Visit our{" "}
                <a
                  href="/contact"
                  className="font-semibold text-[#1E3735] underline-offset-4 hover:underline"
                >
                  Contact Us
                </a>{" "}
                page. We would love to hear from you.
              </p>
            </section>
          </article>
        </div>
      </section>
    </main>
  );
};

export default Page;