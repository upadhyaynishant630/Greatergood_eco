import { createFileRoute } from "@tanstack/react-router";
import { JournalDetailPage } from "@/pages/JournalDetailPage";
import { getArticleBySlug } from "@/data/journal";

export const Route = createFileRoute("/journal/$slug")({
  head: ({ params }) => {
    const post = getArticleBySlug(params.slug);
    return {
      meta: [
        {
          title: post
            ? `${post.title} | greatergood Journal`
            : "Journal Article | greatergood eco",
        },
      ],
    };
  },
  component: function JournalDetailRoute() {
    const { slug } = Route.useParams();
    return <JournalDetailPage slug={slug} />;
  },
});
