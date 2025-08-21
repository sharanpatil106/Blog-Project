import Carousel from "@/components/Carousel";
import Article from "@/components/Article";
import Bottom from "@/components/Bottom";
import Bloggrid from "@/components/Bloggrid";

export default function Home() {
  return (
    <div>
       <Carousel/>
        <Article/>
        <Bloggrid/>
        <Bottom/>
    </div>
  );
}
