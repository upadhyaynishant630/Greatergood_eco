import { createServerFn } from "@tanstack/react-start";
import { homeInstagramPosts } from "../data/home.js";

let cachedFeed = null;
let cachedAt = 0;
const CACHE_TTL_MS = 30 * 60 * 1000;
const fallbackFeed = homeInstagramPosts;

export const getInstagramFeed = createServerFn({ method: "GET" }).handler(async () => {
  if (cachedFeed && Date.now() - cachedAt < CACHE_TTL_MS) {
    return cachedFeed;
  }

  const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN || process.env.META_ACCESS_TOKEN;
  const userId = process.env.INSTAGRAM_USER_ID || process.env.META_INSTAGRAM_USER_ID;

  if (accessToken && userId) {
    try {
      const fields = "id,caption,permalink,timestamp";
      const response = await fetch(
        `https://graph.instagram.com/${encodeURIComponent(userId)}/media?fields=${fields}&limit=5&access_token=${encodeURIComponent(accessToken)}`,
        { cf: { cacheTtl: 1800, cacheEverything: true } },
      );

      if (response.ok) {
        const payload = await response.json();
        const posts = (payload.data || [])
          .filter((post) => post?.permalink)
          .map((post) => ({
            id: post.id,
            link: post.permalink,
            alt: post.caption?.trim() || "Greatergood Instagram post",
            timestamp: post.timestamp || null,
          }));

        if (posts.length > 0) {
          cachedFeed = posts;
          cachedAt = Date.now();
          return posts;
        }
      }
    } catch (error) {
      console.warn("Instagram Graph API request failed; using public feed fallback.", error);
    }
  }

  try {
    const response = await fetch(
      "https://www.instagram.com/api/v1/users/web_profile_info/?username=greatergoodeco",
      {
        headers: {
          "x-ig-app-id": "936619743392459",
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36",
        },
        cf: { cacheTtl: 1800, cacheEverything: true },
      },
    );

    if (!response.ok) {
      console.warn(`Instagram public feed returned HTTP ${response.status}.`);
      cachedFeed = fallbackFeed;
      cachedAt = Date.now();
      return fallbackFeed;
    }

    const payload = await response.json();
    const edges = payload?.data?.user?.edge_owner_to_timeline_media?.edges || [];
    const posts = edges.slice(0, 5).map(({ node }) => ({
      id: node.id,
      link: node.shortcode
        ? `https://www.instagram.com/${node.product_type === "clips" ? "reel" : "p"}/${node.shortcode}/`
        : "https://www.instagram.com/greatergoodeco/",
      alt: node.accessibility_caption || "Greatergood Instagram post",
      timestamp: node.taken_at_timestamp
        ? new Date(node.taken_at_timestamp * 1000).toISOString()
        : null,
    }));

    cachedFeed = posts.length > 0 ? posts : fallbackFeed;
    cachedAt = Date.now();
    return cachedFeed;
  } catch (error) {
    console.warn("Instagram public feed request failed; using cached posts.", error);
    cachedFeed = fallbackFeed;
    cachedAt = Date.now();
    return fallbackFeed;
  }
});
