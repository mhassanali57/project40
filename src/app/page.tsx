// app/instagram/page.tsx
"use client";

import React from "react";

export const SITE_CONFIG = {
  siteKey: "instagram",
  title: "Instagram — Hassan",
  heroTitle: "Welcome to Hassan's Instagram",
  posts: [
    {
      author: "Hassan",
      img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=600&q=80",
      likes: 120,
      comments: 15
    },
    {
      author: "Hassan",
      img: "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?auto=format&fit=crop&w=600&q=80",
      likes: 200,
      comments: 30
    },
    {
      author: "Hassan",
      img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80",
      likes: 95,
      comments: 8
    }
  ]
};

const Header: React.FC = () => (
  <header className="bg-white border-b sticky top-0 z-50">
    <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
      <h1 className="text-2xl font-bold">Instagram Hassan</h1>
      <input
        type="text"
        placeholder="Search Hassan"
        className="px-3 py-2 border rounded-md w-1/3"
      />
      <div className="flex gap-6 text-xl">
        <span>🏠</span>
        <span>❤️</span>
        <span>💬</span>
        <span>👤</span>
      </div>
    </div>
  </header>
);

const PostCard: React.FC<{
  author: string;
  img: string;
  likes: number;
  comments: number;
}> = ({ author, img, likes, comments }) => (
  <div className="bg-white border rounded-md mb-6">
    <div className="px-4 py-2 font-bold">{author}</div>
    <img src={img} alt={author} className="w-full object-cover" />
    <div className="px-4 py-2">
      <p className="font-medium">{likes} likes</p>
      <p className="text-sm text-gray-600">View all {comments} comments</p>
    </div>
  </div>
);

const Feed: React.FC<{ config: typeof SITE_CONFIG }> = ({ config }) => (
  <main className="flex justify-center bg-gray-50 py-10">
    <div className="w-full max-w-2xl">
      {config.posts.map((p, i) => (
        <PostCard key={i} {...p} />
      ))}
    </div>
  </main>
);

const Footer: React.FC = () => (
  <footer className="bg-white border-t">
    <div className="max-w-6xl mx-auto px-6 py-6 text-xs text-gray-500 flex flex-wrap gap-4 justify-center">
      <a href="#">About</a>
      <a href="#">Help</a>
      <a href="#">API</a>
      <a href="#">Privacy</a>
      <a href="#">Terms</a>
      <p>© {new Date().getFullYear()} Instagram Hassan</p>
    </div>
  </footer>
);

export default function Page() {
  const config = SITE_CONFIG;
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Header />
      <Feed config={config} />
      <Footer />
    </div>
  );
}
