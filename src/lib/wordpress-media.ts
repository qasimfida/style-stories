export function getWordPressMediaBase() {
  const { WORDPRESS_API_URL: api, WORDPRESS_MEDIA_URL: media } = process.env;
  if (media) return new URL(media);
  if (api) return new URL("../../../wp-content/uploads/", api.endsWith("/") ? api : api + "/");
}
