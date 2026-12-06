# Style Stories

A scroll-driven 3D storefront built with Next.js, headless WordPress, and WooCommerce. Next.js renders the story and catalog on the server. React Three Fiber loads the interactive scene separately in the browser.

## 1. Set up WordPress in LocalWP

1. In LocalWP, create a WordPress site or start your existing site.
2. In WordPress Admin, go to **Settings → Permalinks** and choose **Post name** if the site is using **Plain** permalinks.
3. Publish a page for the homepage title. Use the built-in Sample Page if it is already published, or note the slug of your own page.
4. In **Plugins → Add New**, install and activate **WooCommerce**.
5. In **Products → Add New**, publish a catalog-visible product with a name and price. For a demo catalog, add **Canvas Weekender** at 89 and **Ribbed Knit Scarf** at 39, using your store currency.
6. Set a **Product image** for the catalog card. Add more images in **Product gallery** for the product detail page.

Use the site URL shown in LocalWP. For example, if the URL is `http://localhost:10003`, the WordPress API base is `http://localhost:10003/wp-json/wp/v2`. To check that WooCommerce exposes your catalog, open `http://localhost:10003/wp-json/wc/store/v1/products` with your own site URL.

## 2. Run Next.js

Use Node.js 24 LTS and npm.

```sh
git clone https://github.com/qasimfida/style-stories.git
cd style-stories
npm ci
cp .env.example .env.local
```

Set these values in `.env.local` using your LocalWP URL and published page slug.

```dotenv
WORDPRESS_API_URL=http://localhost:10003/wp-json/wp/v2
WORDPRESS_PAGE_SLUG=sample-page
```

If product photos are hosted separately, set `WORDPRESS_MEDIA_URL` to the trusted uploads base, such as `https://media.example.com/uploads/`. Restart the dev server after changing environment settings.

```sh
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Scroll through the 3D story, then select a product from the **Products** section to open its gallery. The homepage title comes from WordPress. Edit the starter chapter copy in `src/app/page.tsx` and the scene in `src/features/story/`.

## 3. Build and run in production

```sh
npm run lint
npm run build
npm start
```

Set the environment variables before building. For a hosted deployment, use a WordPress URL reachable from the Next.js server and configure your media URL if needed. Production refreshes cached WordPress responses on a 60-second interval.

The repository contains the Next.js frontend. Set up WordPress, WooCommerce, and the catalog in LocalWP or on your WordPress host using the steps above.
