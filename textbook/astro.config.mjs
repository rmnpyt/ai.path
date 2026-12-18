import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
export default defineConfig({
  site: 'https://rmnpyt.github.io',
  base: '/ai.path',
  markdown: { processor: unified({ remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] }) },
  integrations: [starlight({
    title: 'AI.Path — Applied AI Engineering',
    description: 'An interactive engineering handbook for intelligent systems.',
    social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/rmnpyt/ai.path' }],
    customCss: ['./src/styles/textbook.css', 'katex/dist/katex.min.css'],
    sidebar: [
      { label: 'Start here', items: [{ label: 'Welcome', link: '/' }, { label: 'How to study', link: '/how-to-study/' }] },
      { label: '1. AI & LLM Fundamentals', items: [{ autogenerate: { directory: '01-fundamentals' } }] },
      { label: '2. LLM Applications', items: [{ autogenerate: { directory: '02-llm-applications' } }] },
      { label: '3. Retrieval-Augmented Generation', items: [{ autogenerate: { directory: '03-rag' } }] },
      { label: '4. Agents & Integration', items: [{ autogenerate: { directory: '04-agents' } }] },
      { label: '5. Open Models & Inference', items: [{ autogenerate: { directory: '05-inference' } }] },
      { label: '6. Production AI Engineering', items: [{ autogenerate: { directory: '06-production' } }] },
      { label: 'Interactive playground', link: '/playground/' },
    ],
  })],
});
