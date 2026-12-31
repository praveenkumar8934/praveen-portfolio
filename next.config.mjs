import mdx from "@next/mdx";
import slug from "rehype-slug";
import pretty from "rehype-pretty-code";
export default mdx({
  options: { rehypePlugins: [slug, [pretty, { theme: "github-dark" }]] },
})({
  pageExtensions: ["tsx", "ts", "mdx"],
  poweredByHeader: false,
  devIndicators: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: Object.entries({
          "X-Content-Type-Options": "nosniff",
          "Referrer-Policy": "strict-origin-when-cross-origin",
          "X-Frame-Options": "DENY",
          "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
          "Content-Security-Policy":
            "frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'",
        }).map(([key, value]) => ({ key, value })),
      },
    ];
  },
});
