import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct } from "@/lib/wordpress";

export const revalidate = 60;

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  return (
    <main className="products product-detail">
      <Link href="/#products">All products</Link>
      <h1>{product.name}</h1>
      {product.price && <p>{product.price}</p>}
      {product.images.length > 0 && (
        <ul className="product-gallery" aria-label="Product photos">
          {product.images.map((image, index) => (
            <li key={image.id} className="product-photo">
              <Image
                src={image.src}
                alt={image.alt || `${product.name}, photo ${index + 1}`}
                fill
                sizes="(max-width: 40rem) 84vw, 42vw"
                loading={index === 0 ? "eager" : "lazy"}
              />
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
