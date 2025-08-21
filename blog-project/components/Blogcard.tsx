import Link from "next/link";

type BlogProps = {
  blog: any;
};

export default function Blogcard({ blog }: BlogProps) {
  if (!blog) {
    return (
      <div className="text-red-500">
        Invalid blog data. Please check your API response.
      </div>
    );
  }
  console.log(blog)

  const { title, author, content, date, image, tags } = blog;

  const imageUrl =
    image && image[0]?.url
      ? `http://localhost:1337${image[0].url}`
      : "/default.jpg";

  const formattedDate = date
    ? new Date(date).toLocaleDateString("en-GB", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "Unknown Date";

  return (
    <div className="bg-white rounded-xl w-[450px] ml-[30px] mb-[20px] shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-200">
      
      <div className="relative">
        <img
          src={imageUrl}
          alt={title || "Blog Image"}
          className="w-full h-56 object-cover"/>
        {tags && (
          <span className="absolute top-2 left-2 bg-blue-600 text-white text-sm font-semibold px-3 py-1 rounded-full capitalize">
            {tags.split(",")[0].trim()}
          </span>
        )}
      </div>

      
      <div className="p-4 space-y-3">
        
        <div className="flex items-center text-sm text-gray-500 justify-between">
          <div className="flex items-center space-x-1">
            <img
              src="https://i.pravatar.cc/30"
              alt={author || "Author"}
              className="w-6 h-6 rounded-full"
            />
            <p className="font-bold">{author || "Unknown Author"}</p>
          </div>
          <div className="flex items-center space-x-1">
            <p className="font-bold"> • {formattedDate}</p>
          </div>
          <div className="flex items-center space-x-1">
            <p className="font-bold "> • 5 min read</p>
          </div>
        </div>

        
        <h2 className="text-2xl font-bold text-gray-800 leading-tight">
          {title || "Untitled"}
        </h2>

        
        <p className="text-gray-600 text-lg font-semibold">
          {content ? `${content.slice(0, 150)}...` : "No content available."}
        </p>
    
        
        {tags && (
          <div className="flex flex-wrap gap-2">
            {tags.split(",").map((tag: string, index: number) => (
              <span
                key={index}
                className="bg-gray-100 text-gray-800 text-sm px-2 py-1 rounded-md font-medium">
                #{tag.trim()}
              </span>
            ))}
          </div>
        )}

        
        <div>
          <Link
            href={`/blog/${blog.slug}`}
            className="text-blue-600 text-ls font-bold hover:underline flex items-center gap-1">
            Read More →
          </Link>
        </div>
      </div>
    </div>
  );
}
