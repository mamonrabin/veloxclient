
import { blogList } from "@/src/api/blogsApi";
import BlogCard from "@/src/components/card/BlogCard";

const Page = () => {
  return (
    <main className="min-h-screen bg-white">
      {/* Header */}
      <section className="Container border-b border-gray-100 py-10 sm:py-14">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-[#78968A]">
          Our Journal
        </p>

        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-[#203B39] sm:text-4xl">
              Latest Stories
            </h1>
            <p className="mt-3 text-sm text-gray-500">
              Stories, ideas and inspiration for everyday life.
            </p>
          </div>

          <p className="text-xs text-gray-400">
            {blogList?.length || 0} Articles
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="Container py-10 sm:py-14">
        {blogList?.length > 0 ? (
          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {blogList.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <h2 className="text-lg font-semibold text-[#203B39]">
              No articles available
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              New stories are coming soon. Please check back later.
            </p>
          </div>
        )}
      </section>
    </main>
  );
};

export default Page;
