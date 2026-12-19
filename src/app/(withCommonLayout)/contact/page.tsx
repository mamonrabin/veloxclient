
import {
  Building2,
  MapPin,
  Phone,
  Mail,
  FileText,
} from "lucide-react";

const contactInfo = [
  {
    icon: Building2,
    label: "Trade Name",
    value: "TITASWEB // তিতাসওয়েব",
  },
  {
    icon: Phone,
    label: "Phone Number",
    value: "+8801746770324",
    href: "tel:+8801746770324",
  },
  {
    icon: Mail,
    label: "Email Address",
    value: "almamon757@gmail.com",
    href: "mailto:almamon757@gmail.com",
  },
  {
    icon: MapPin,
    label: "Warehouse Address",
    value:
      "Cha 70, North Badda, 5th Floor, Pragati Sarani, Badda, Dhaka 1229",
  },
  {
    icon: FileText,
    label: "Trade Number",
    value: "FRAD/TDCA/124613/2025",
  },
];

const Page = () => {
  return (
    <main className="Container py-14 sm:py-20">
      <div className="mx-auto max-w-4xl">
        {/* Heading */}
        <div className="mb-10 text-center sm:mb-14">
          <span className="text-xs font-semibold uppercase tracking-[3px] text-[#78968A]">
            Get In Touch
          </span>

          <h1 className="mt-3 text-2xl font-bold uppercase tracking-wider text-[#203B39] sm:text-4xl">
            Contact Information
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
            Have a question or need assistance? Reach out to our friendly
            support team for help with orders, products, or styling advice.
          </p>
        </div>

        {/* Contact Details */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          {contactInfo.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className={`flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:gap-6 sm:px-8 ${
                  index !== contactInfo.length - 1
                    ? "border-b border-gray-100"
                    : ""
                }`}
              >
                <div className="flex shrink-0 items-center gap-3 sm:w-52">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#203B39]/5 text-[#203B39]">
                    <Icon size={19} />
                  </div>

                  <span className="text-sm font-semibold text-[#203B39]">
                    {item.label}
                  </span>
                </div>

                <div className="sm:flex-1">
                  {item.href ? (
                    <a
                      href={item.href}
                      className="break-words text-sm text-gray-600 transition-colors hover:text-[#203B39]"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="break-words text-sm leading-6 text-gray-600">
                      {item.value}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
};

export default Page;
