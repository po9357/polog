import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

function rehypeBlogEnhancements() {
  return (tree) => {
    function walk(node) {
      if (!node || !Array.isArray(node.children)) return;
      for (let i = 0; i < node.children.length; i++) {
        const child = node.children[i];
        if (child.type === 'element') {
          if (child.tagName === 'a' && child.properties && typeof child.properties.href === 'string') {
            if (/^https?:\/\//.test(child.properties.href)) {
              child.properties.target = '_blank';
              child.properties.rel = 'noopener noreferrer';
            }
          }
          if (child.tagName === 'table') {
            node.children[i] = {
              type: 'element',
              tagName: 'div',
              properties: { className: ['table-wrap'] },
              children: [child],
            };
            walk(child);
            continue;
          }
          walk(child);
        }
      }
    }
    walk(tree);
  };
}

export default defineConfig({
  site: 'https://po9357.github.io',
  base: '/polog',
  output: 'static',
  integrations: [sitemap()],
  markdown: {
    rehypePlugins: [rehypeBlogEnhancements],
  },
});
