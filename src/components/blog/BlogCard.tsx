import Link from "next/link";
import { displayTitle, postHref, type BlogPost } from "@/content/blog";
import { shortDate } from "@/lib/dates";
import { PostVisual } from "./heroes";

/** Listing card for a long-form article. The whole card is one link. */
export function BlogCard({ post, priority }: { post: BlogPost; priority?: boolean }) {
  return (
    <Link href={postHref(post)} className="bcard" data-track="blog_card" data-location="blog_listing">
      <span className="bcard-img">
        <PostVisual post={post} sizes="(min-width: 1264px) 580px, (min-width: 820px) 46vw, 92vw" priority={priority} />
      </span>
      <div className="bcard-body">
        <span className="tag">{post.category}</span>
        <h3>{displayTitle(post)}</h3>
        <p>{post.description}</p>
        <div className="bcard-foot">
          <span><time dateTime={post.published}>{shortDate(post.published)}</time> · {post.readMinutes} min read</span>
          <span className="bcard-go">Read article <span aria-hidden="true">→</span></span>
        </div>
      </div>
    </Link>
  );
}
