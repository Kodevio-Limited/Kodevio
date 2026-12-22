"use client";

import Image from "next/image";

/*
 * Figma 1267:41649 — "Ideas & Insights From Our Blog".
 * 1662-wide grid, two 815×547 cards per row (32px gutter), the right column
 * dropped 116px, white 28px-radius cards, 316px image, 30px body padding,
 * 10-min pill #EEEEFD, and a centred gradient "View All Blog" button.
 */

const POSTS = [
  {
    id: 1,
    image: "/blog/post-1.webp",
    minutes: "8 min",
    title: "How Custom Software Turns Operational Chaos Into Growth",
    excerpt:
      "A practical look at the workflows custom software replaces, and the measurable lift teams see in the first quarter.",
  },
  {
    id: 2,
    image: "/blog/post-2.webp",
    minutes: "6 min",
    title: "Design Systems That Scale With Your Product, Not Against It",
    excerpt:
      "Tokens, components and governance — the decisions that keep a design system useful long after the redesign ships.",
  },
  {
    id: 3,
    image: "/blog/post-3.webp",
    minutes: "10 min",
    title: "Where AI Actually Pays Off in Product Development",
    excerpt:
      "Beyond the demo: the three places AI removes real cost from a product team, and the places where it doesn't.",
  },
  {
    id: 4,
    image: "/blog/post-4.webp",
    minutes: "7 min",
    title: "From MVP to Market: Shipping Fast Without Cutting Corners",
    excerpt:
      "How we scope, build and launch a first release that validates demand without locking you into the wrong architecture.",
  },
];

function BlogIcon() {
  return (
    <span className="flex size-[46px] items-center justify-center rounded-[10px] border border-[#665FEA] bg-white sm:size-[50px]">
      <svg viewBox="0 0 24 24" fill="none" className="size-[22px] text-[#665FEA] sm:size-[24px]" aria-hidden="true">
        <path
          d="M5 4.5h9.5L19 9v10.5H5V4.5Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M14 4.5V9h4.5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M8 13h8M8 16.5h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    </span>
  );
}

function BlogCard({ post }: { post: (typeof POSTS)[number] }) {
  return (
    <article className="group overflow-hidden rounded-[22px] bg-white shadow-[0_1px_3.8px_rgba(0,0,0,0.08)] sm:rounded-[28px]">
      <div className="relative aspect-[815/316] w-full overflow-hidden">
        <Image
          src={post.image}
          alt=""
          fill
          sizes="(max-width: 1024px) 100vw, 815px"
          className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />
      </div>

      <div className="p-5 sm:p-7 lg:px-[30px] lg:py-[20px]">
        <span className="inline-flex items-center rounded-[37px] bg-[#EEEEFD] px-[13px] py-[8px] font-['Satoshi'] text-[13px] font-medium leading-[1.3] text-[#665FEA] sm:text-[15px]">
          {post.minutes}
        </span>
        <h3 className="mt-[14px] font-['Satoshi'] text-[22px] font-medium leading-[1.28] text-[#1b1b1f] sm:text-[27px] lg:text-[30px]">
          {post.title}
        </h3>
        <p className="mt-[10px] line-clamp-2 font-['Satoshi'] text-[14px] leading-[1.45] text-[#686868] sm:text-[15px]">
          {post.excerpt}
        </p>
      </div>
    </article>
  );
}

export default function BlogSection() {
  return (
    <section id="blog" aria-label="Ideas and insights from our blog" className="w-full bg-white">
      <div className="compact-80 mx-auto w-full max-w-[1662px] px-5 pb-20 pt-20 sm:px-8 lg:pb-[100px] lg:pt-[96px]">
        <header className="flex flex-col items-center text-center">
          <BlogIcon />
          <h2 className="mt-6 font-['Poppins',sans-serif] text-[34px] font-medium leading-[1.3] text-[#2d2f33] sm:text-[46px] lg:text-[60px] lg:leading-[1.4]">
            Ideas &amp; Insights
            <br />
            From Our Blog
          </h2>
        </header>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:mt-14 lg:grid-cols-2 lg:gap-8">
          <div className="flex flex-col gap-6 lg:gap-8">
            <BlogCard post={POSTS[0]} />
            <BlogCard post={POSTS[2]} />
          </div>
          <div className="flex flex-col gap-6 lg:mt-[116px] lg:gap-8">
            <BlogCard post={POSTS[1]} />
            <BlogCard post={POSTS[3]} />
          </div>
        </div>

        <div className="mt-12 flex justify-center lg:mt-[80px]">
          <a
            href="#blog"
            className="group flex h-[56px] items-center justify-center gap-2 rounded-[57px] px-[28px] font-['Satoshi'] text-[17px] font-bold text-white transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] sm:h-[59px] sm:px-[32px] sm:text-[18px]"
            style={{
              backgroundImage:
                "linear-gradient(167.63deg, rgb(154,150,255) 8.4213%, rgb(104,97,238) 47.735%, rgb(88,81,234) 87.048%)",
              boxShadow: "0 4px 16.3px 11px rgba(0,0,0,0.06)",
            }}
          >
            View All Blog
            <svg viewBox="0 0 24 24" fill="none" className="size-5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
