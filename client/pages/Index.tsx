export default function Index() {
  return (
    <div className="min-h-screen overflow-hidden">
      {/* Animated background gradient */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-purple-100 to-pink-50" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-soft" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-soft" />
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-accent/10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-soft" />
      </div>

      {/* Header Navigation */}
      <header className="relative z-10 px-6 py-8 md:py-10">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="text-3xl">👯</div>
            <h1 className="font-display text-xl md:text-2xl font-bold gradient-text">
              For Suhani
            </h1>
          </div>
          <div className="text-2xl animate-float">✨</div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 px-6 py-12 md:py-20">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <section className="text-center mb-16 md:mb-24 animate-fade-in">
            {/* Decorative elements */}
            <div className="flex justify-center gap-4 mb-8 md:mb-12">
              <span className="text-3xl md:text-4xl animate-float" style={{ animationDelay: "0s" }}>
                🐥
              </span>
              <span className="text-3xl md:text-4xl animate-float" style={{ animationDelay: "1s" }}>
                💜
              </span>
              <span className="text-3xl md:text-4xl animate-float" style={{ animationDelay: "2s" }}>
                🐥
              </span>
            </div>

            {/* Main heading */}
            <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-foreground leading-tight">
              You've got this{" "}
              <span className="gradient-text">
                halwai
              </span>
            </h2>
          </section>

          {/* Message Card */}
          <section className="mb-16 md:mb-24">
            <div className="glass-effect p-8 md:p-12 lg:p-16 space-y-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              {/* Main message - part 1 */}
              <div className="space-y-4">
                <p className="text-xl md:text-2xl font-semibold text-primary leading-relaxed">
                  You are so strong.
                </p>
                <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                  I see the strength in you every single day. Right now, going through this tough time, you're handling it with such grace and courage. You're braver than you believe, and I'm in awe of you. 💜
                </p>
              </div>

              {/* Divider with heart */}
              <div className="flex justify-center my-6">
                <span className="text-3xl md:text-4xl animate-heart-beat">👯</span>
              </div>

              {/* Main message - part 2 */}
              <div className="space-y-4">
                <p className="text-xl md:text-2xl font-semibold text-secondary leading-relaxed">
                  Whatever you do is right.
                </p>
                <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                  Trust yourself. You don't need to have all the answers. Whatever choice you make, whatever path you take—it's right because you chose it. Your instincts are good. You know yourself better than anyone. Believe in that.
                </p>
              </div>

              {/* Main message - part 3 */}
              <div className="space-y-4">
                <p className="text-xl md:text-2xl font-semibold text-primary leading-relaxed">
                  I'm always with you.
                </p>
                <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                  Through every moment, every doubt, every win and every stumble. You're never walking this alone. I'm right here, believing in you with everything I have.
                </p>
              </div>

              {/* Decorative line */}
              <div className="flex justify-center gap-2 pt-4">
                <span className="text-2xl">✨</span>
                <span className="text-2xl">👯</span>
                <span className="text-2xl">✨</span>
              </div>
            </div>
          </section>

          {/* Supporting Message */}
          <section className="text-center">
            <div className="space-y-6">
              <p className="text-lg md:text-xl text-gray-600 italic">
                On your best days and your toughest days—remember this. You are strong. You are capable. And whatever you decide, it's the right decision because you made it with your heart. I believe in you. Always.
              </p>

              {/* Floating hearts grid */}
              <div className="grid grid-cols-3 md:grid-cols-5 gap-4 mt-8 max-w-md mx-auto">
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
                  <div
                    key={i}
                    className="text-2xl md:text-3xl animate-float"
                    style={{
                      animationDelay: `${i * 0.3}s`,
                    }}
                  >
                    {i % 2 === 0 ? "💜" : "🐥"}
                  </div>
                ))}
              </div>

              {/* Footer message */}
              <div className="mt-12 pt-8 border-t-2 border-primary/20">
                <p className="text-lg md:text-xl text-gray-700 mb-6 italic leading-relaxed">
                  "You've got this. And if you don't on any given day, that's okay too. I've got you covered. That's what we do for the people we love. We show up. We believe. We stay."
                </p>
                <p className="text-sm md:text-base text-gray-600 mb-2">
                  With all my love and faith in you,
                </p>
                <p className="text-xl md:text-2xl font-display font-bold gradient-text">
                  Always by your side 💜
                </p>
                <p className="text-lg md:text-xl font-display font-semibold text-secondary mt-2">
                  your momo
                </p>
                <p className="text-xs md:text-sm text-gray-500 mt-8 pt-6 border-t border-primary/10 italic">
                  p.s. i used purple cuz its ur fav not bcuz i need blinkit 😭
                </p>
                <p className="text-xs md:text-sm text-gray-500 mt-3 italic">
                  p.p.s. now you have to believe im more tech than you 👨‍💻
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Floating background decorations */}
      <div className="fixed bottom-10 left-10 text-5xl opacity-20 pointer-events-none animate-float">
        🌸
      </div>
      <div className="fixed top-1/3 right-10 text-4xl opacity-20 pointer-events-none animate-float" style={{ animationDelay: "2s" }}>
        💜
      </div>
    </div>
  );
}
