import Blogcard from './Blogcard'
import axios from 'axios';

const apiUrl = process.env.NEXT_PUBLIC_STRAPI_API_URL as string
const token = process.env.STRAPI_API_TOKEN

console.log("kkkk");


async function getBlogs() {
  try {
    const res = await axios.get(`${apiUrl}/api/blogs?populate=*`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    return res.data.data
  } catch (err) {
    console.error('Error fetching blogs:', err)
    return []
  }
}

export default async function Bloggrid() {
  const blogs = await getBlogs()

  return (
    <div className='border-r-4 border-l-4 ml-[0px] mr-[0px] h-auto'>
      <div className=" w-full   flex flex-wrap gap-4 ml-[50px] ">
      {blogs.map((blog: any) => (
        <Blogcard key={blog.id} blog={blog} />
      ))}
    </div>

    <div className='  text-center mt-16 '>
      <button className='bg-blue-600 text-xl px-8 py-3 text-white rounded-lg font-bold hover:bg-blue-700 transition-colors'>Load More Article</button>
    </div>

    <div className='h-[60px]'>
    </div>
    </div>
  )
}
