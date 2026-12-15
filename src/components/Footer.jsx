export default function Footer() {
  return (
    <footer className="border-t border-violet-100 bg-white/50 backdrop-blur-sm mt-12">
      <div className="container mx-auto px-4 max-w-5xl py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-violet-500">
          <div className="flex items-center gap-2">
            <span>📰</span>
            <span>news.saneax.in — Edited by Sanjay Upadhyay</span>
          </div>
          <div className="flex gap-4">
            <span>Sharp analysis. Independent voice.</span>
            <span className="text-orange-400">•</span>
            <span>Good over evil.</span>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 mt-6 pt-5 border-t border-violet-100 text-xs">
          <span className="uppercase tracking-wider text-violet-300">The saneax network</span>
          <a href="https://news.saneax.in" className="text-orange-500 hover:underline">News</a>
          <a href="https://blog.saneax.in" className="text-orange-500 hover:underline">Blog</a>
          <a href="https://risingstars.saneax.in" className="text-orange-500 hover:underline">Rising Stars</a>
        </div>
        <div className="text-center mt-4 text-xs text-violet-300">
          Published by saneax.
        </div>
      </div>
    </footer>
  )
}
