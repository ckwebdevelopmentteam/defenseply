import articles from "@/data/blog.json";
import BlogDrawer from "@/components/blog/BlogDrawer";

export function BlogSection({ items = articles }: { items?: typeof articles }) {
  return (
    <div id="blog">
      <BlogDrawer
        articles={items}
        eyebrow="Insights & Perspectives"
        title="Perspectives on Material Science, Architecture & Sustainable Living"
        description="Explore the material science, manufacturing infrastructure, and people behind DEFENSEPLY’s WPC and PVC building materials."
      />
    </div>
  );
}
