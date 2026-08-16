import fs from "fs/promises";
import path from "path";
import { compileMDX } from "next-mdx-remote/rsc";

const root = process.cwd();

function normalizeImagePath(value) {
  return value
    .replace(/^['"]|['"]$/g, "")
    .replace(/^\.\.\/images\//, "/images/")
    .replace(/^\.\.\/\.\.\/images\//, "/images/");
}

export async function getCarouselItems() {
  const file = path.join(root, "content", "carousel.md");
  const source = await fs.readFile(file, "utf8");
  const { frontmatter } = await compileMDX({
    source,
    options: {
      parseFrontmatter: true,
    },
  });

  return (frontmatter.images?.gallery || []).map((item) => ({
    ...item,
    image: normalizeImagePath(item.image),
  }));
}

export async function getPartners() {
  const directory = path.join(root, "content", "partners");
  const filenames = await fs.readdir(directory);
  const partners = await Promise.all(
    filenames
      .filter((filename) => filename.endsWith(".md"))
      .map(async (filename) => {
        const source = await fs.readFile(path.join(directory, filename), "utf8");
        const { frontmatter } = await compileMDX({
          source,
          options: {
            parseFrontmatter: true,
          },
        });
        return {
          ...frontmatter,
          logo: frontmatter.logo ? normalizeImagePath(frontmatter.logo) : "",
        };
      })
  );

  return {
    founders: partners.filter((partner) => partner.membership === "founder"),
    businessPartners: partners.filter(
      (partner) => partner.membership === "business-partner"
    ),
    members: partners.filter((partner) => partner.membership === "member"),
  };
}
