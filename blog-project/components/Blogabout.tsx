import {
  FaRegCalendar,
  FaClock,
  FaTwitter,
  FaFacebook,
  FaLinkedin,
  FaLink,
  FaEye,
} from 'react-icons/fa';
import Blogcard from './Blogcard';
import axios from 'axios';

type BlogProps = {
  params: {
    slug: string;
  };
};


export async function getBlogBySlug(slug: string) {
  const url = `${process.env.NEXT_PUBLIC_STRAPI_API_URL}/api/blogs?filters[slug][$eq]=${encodeURIComponent(slug)}&populate=image`;

  console.log("Fetching blog from:", url);

  const res = await axios.get(url, {
    headers: {
      Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
    },
  });

  if (!res) {
    const errorText = await res;
    console.error(" Failed to fetch blog:", errorText);
    throw new Error('Failed to fetch blog');
  }

  const data = await res.data;
  console.log("Raw data:", data);

  if (!data || !data.data || data.data.length === 0) {
    console.warn(" No blog found for slug:", slug);
    return null;
  }

  return data.data[0]; 
}

export async function getOtherBlogs(excludeSlug: string) {
  const url = `${process.env.NEXT_PUBLIC_STRAPI_API_URL}/api/blogs?filters[slug][$ne]=${encodeURIComponent(excludeSlug)}&populate=*&pagination[limit]=2`;

  const res = await axios.get(url, {
    headers: {
      Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
    },
  });

  if (!res) {
    throw new Error('Failed to fetch other blogs');
  }

  const data = await res.data;
  console.log("other blogs are " , data)
  return data.data; 
}

export default async function Blogabout({ params }: BlogProps) {

  const blog = await getBlogBySlug(params.slug);
  const otherBlogs = await getOtherBlogs(params.slug);
 
  if (!blog) {
    return (
      <div className="text-center text-red-600 font-semibold text-xl mt-20">
        Blog not found
      </div>
    );
  }

  const { title, content, date, tags, image, author } = blog;

  const formattedDate = new Date(date).toLocaleDateString('en-GB', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

const imageUrlFromStrapi = image && image.length > 0 ? image[0].url : null;
const coverImageUrl = imageUrlFromStrapi
  ? `${process.env.NEXT_PUBLIC_STRAPI_API_URL}${imageUrlFromStrapi}`
  : '/default.jpg';

const authorName = author || 'Unknown Author';
const authorAvatar = 'https://i.pravatar.cc/30';

  return (
    <div className="flex justify-center border-l-4 bg-gray-100 border-r-4 ml-[0px] mr-[0px] mt-[-10px] py-3">
      <div className="w-[1100px] bg-gray-100 px-6 py-8 border-gray-200">
        
        <div className="mb-4">
          {tags?.split(',')[0]?.trim() && (
            <span className="inline-block bg-blue-100 text-blue-800 text-sm font-medium rounded-full px-3 py-1 mr-2">
              {tags.split(',')[0].trim()}
            </span>
          )}
        </div>

        <h1 className="text-4xl font-bold text-gray-900 mb-6 leading-snug">
          {title}
        </h1>

        <div className="flex items-center  space-x-4">
          <div className='relative top-3'>
            <img
            src={authorAvatar}
            alt={authorName}
            className="w-10 h-10  rounded-full object-cover"/>
          </div>

          <div className="text-sm text-gray-600 flex items-center space-x-4">
            <p className="text-gray-900 text-xl font-medium">{authorName}</p>
            <div className='flex  mt-[50px] absolute px-0'>
            <div className="flex flex-nowrap items-center gap-1 ">
              <FaRegCalendar />
              <span className='text-[15px] font-semibold'>{formattedDate}</span> &nbsp; &nbsp; 
            </div>
            <div className="flex items-center gap-1 ">
              <FaClock />
              <span className='text-[15px] font-semibold'>5 min read</span>&nbsp; &nbsp;
            </div>
            <div className="flex items-center gap-1">
              <FaEye />
              <span className='text-[15px] font-semibold'>2.3k views</span>
            </div>
          </div>
            </div>
        </div>

        <div className="h-[500px] w-full mt-12">
          <img
            className="h-full w-full rounded-xl object-cover"
            src={coverImageUrl}
            alt="Cover"
          />
        </div>

        <div className="w-full mt-12 prose max-w-none">
          <div className='text-xl text-gray-500 font-bold mb-8' dangerouslySetInnerHTML={{ __html: content }} />
        </div>

        <div className="border-t-2 border-gray-200  font-bold py-3 mt-12">
          <h2 className="text-xl  font-semibold text-gray-900 mb-3">Tags</h2>
          <div className="flex flex-wrap gap-2">
            {tags?.split(',').map((tag: string, index: number) => (
              <span
                key={index}
                className="bg-gray-200 font-bold text-gray-700 rounded-full text-sm hover:bg-gray-300 cursor-pointer px-3 py-2">
                #{tag.trim()}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h3 className="border-t-2 border-gray-200 py-3 mt-9 text-xl font-bold mb-3 text-gray-900">
            Share this post
          </h3>
          <div className="flex space-x-4">
            <button className="flex font-bold items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white px-4 py-2">
              <FaTwitter /> Twitter
            </button>
            <button className="flex font-bold items-center gap-2 rounded-lg bg-blue-800 hover:bg-blue-900 text-white px-4 py-2">
              <FaFacebook /> Facebook
            </button>
            <button className="flex font-bold items-center gap-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white px-4 py-2">
              <FaLinkedin /> LinkedIn
            </button>
            <button className="flex font-bold items-center gap-2 rounded-lg bg-gray-600 hover:bg-gray-700 text-white px-4 py-2">
              <FaLink /> Copy Link
            </button>
          </div>
        </div>

        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Related Posts</h2>
          <div className="flex flex-wrap gap-6">
            {otherBlogs.map((otherBlog: any) => {
              const blogData = otherBlog || {};

              
              let imageUrl = '/default.jpg';
              if (
                blogData.image &&
                Array.isArray(blogData.image) &&
                blogData.image.length > 0 &&
                blogData.image[0]?.url
              ) {
                imageUrl = process.env.NEXT_PUBLIC_STRAPI_API_URL + blogData.image[0].url;
              }

              return (
                  <Blogcard
                    key={otherBlog.id}
                    blog={{
                      ...blogData,
                      id: otherBlog.id, 
                  }}/>
                );
              })}
            </div>
          </div>
      </div>
    </div>
  );
}