import { createClient } from "@/lib/supabase/server";
import { ProductCardProps } from "@/components/ProductCard";
import { HeroSection } from "@/components/home/HeroSection";
import AccordionGallery from "@/components/home/AccordionGallery";

const categoryFallbacks: Record<string, string> = {
  Rings: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop",
};

const categoryItems = [
  { image: 'https://picsum.photos/seed/luxe_matching/800/1200', label: 'Matching Jewellery', link: '/shop?category=Matching%20Jewellery' },
  { image: 'https://picsum.photos/seed/luxe_jewelry/800/1200', label: 'Jewellery', link: '/shop?category=Jewellery' }
];

export default async function Home() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select("id, title, price, category, image_urls, metal_type, gemstone_spec, sku")
    .eq("is_active", true)
    .limit(8);

  const products = (data ?? []) as ProductCardProps[];
  const heroImage = products.find((product) => product.image_urls?.[0])?.image_urls?.[0] ?? categoryFallbacks.Rings;

  return (
    <div className="w-full bg-[#FAFAFA] text-[#1A1A1A] overflow-x-hidden">
      <HeroSection heroImage={heroImage} />
      <div className="max-w-screen-2xl mx-auto px-4 md:px-12 py-12 md:py-24">
        <AccordionGallery
          items={categoryItems}
          defaultIndex={0}
          expandRatio={0.6}
          trigger="hover"
          accentColor="#A89060"
          overlayColor="#FAFAFA"
          textColor="#1A1A1A"
          grayscale={false}
          showLabels
          duration={0.6}
          ease="power3.out"
          parallax={0.5}
          tilt={8}
          stagger={0.06}
          height={650}
          gap={12}
          radius={0}
          orientation="horizontal"
        />
      </div>
    </div>
  );
}
