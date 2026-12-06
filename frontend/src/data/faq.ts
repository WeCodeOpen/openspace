import { REPO_URL } from '../lib/github';

export type FaqItem = {
  q: string;
  a: string;
  link?: { label: string; href: string };
};

/** Single source of truth: rendered on the page and emitted as FAQPage structured data. */
export const FAQS: FaqItem[] = [
  {
    q: 'Is it free?',
    a: 'Yes. openspace is free and open source under the Apache-2.0 license. You can use it, modify it and self-host it — including for commercial use — with no subscription.',
    link: { label: 'Read the license', href: `${REPO_URL}/blob/main/LICENSE` },
  },
  {
    q: 'Can I self-host?',
    a: 'Yes — that is the whole idea. openspace is designed to run on your own server or computer so you keep full ownership of your data. The project is in early development, and setup guides will be published in the GitHub repository as the first release takes shape.',
    link: { label: 'Follow progress on GitHub', href: REPO_URL },
  },
  {
    q: 'Which AI models work?',
    a: 'Any AI client that supports the Model Context Protocol (MCP) — such as Claude, ChatGPT, Cursor or Google Antigravity — as well as local agents. You bring your own model; openspace is not tied to any single provider.',
  },
  {
    q: 'How do I contribute?',
    a: 'Star the repo, open an issue with an idea or a bug, or pick up an issue and send a pull request. Code, design, documentation and testing all count, and everyone is welcome.',
    link: { label: 'Join WeCodeOpen on GitHub', href: 'https://github.com/WeCodeOpen' },
  },
];
