import Blogabout from '@/components/Blogabout';

type Props = {
  params: {
    slug: string;
  };
};

export default function Page({ params }: Props) {
  return <Blogabout params={params} />;
}
