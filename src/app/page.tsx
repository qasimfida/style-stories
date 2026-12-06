import Image from "next/image";
import Link from "next/link";
import { StoryBackdrop } from "@/features/story/story-backdrop";
import { getProducts, getStoryTitle } from "@/lib/wordpress";

export const revalidate = 60;

export default async function Home() {
  const [title, products] = await Promise.all([getStoryTitle(), getProducts()]);

  return (
    <main>
      <article className="story" id="style-story">
        <StoryBackdrop />
        <div className="story-copy">
          <header className="chapter">
            <h1>{title ?? "Style Stories"}</h1>
            <a href="#form">Explore the story</a>
          </header>
          <section className="chapter" id="form">
            <h2>Form in motion</h2>
            <p>A silhouette changes as you see it from a new angle.</p>
          </section>
          <section className="chapter">
            <h2>The final turn</h2>
            <p>Shape, light, and texture come together.</p>
            <a href="#products">View products</a>
          </section>
        </div>
      </article>
      <section className="products" id="products" aria-labelledby="products-title">
        <h2 id="products-title">Products</h2>
        {products?.length ? (
          <ul className="product-grid">
            {products.map((product) => (
              <li key={product.id}>
                <Link href={`/products/${product.slug}`} prefetch={false} className="product-card">
                  {product.cover && (
                    <div className="product-cover">
                      <Image
                        src={product.cover.src}
                        alt=""
                        fill
                        sizes="(max-width: 40rem) 84vw, 42vw"
                      />
                    </div>
                  )}
                  <h3>{product.name}</h3>
                  {product.price && <p>{product.price}</p>}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p>{products ? "No products are available yet." : "Products are temporarily unavailable."}</p>
        )}
      </section>
    </main>
  );
}
