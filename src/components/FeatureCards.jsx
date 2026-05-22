export default function FeatureCards() {
  const features = [
    {
      title: 'Weekly Planner',
      description: 'Visual calendar for planning rhythmic weekly routines',
      icon: '📅',
    },
    {
      title: 'Rhythm Cards',
      description: 'Morning, afternoon, and evening activity suggestions',
      icon: '🌅',
    },
    {
      title: 'Seasonal Guide',
      description: 'Weather-aware, season-specific activity recommendations',
      icon: '🍂',
    },
    {
      title: 'Storytelling',
      description: 'Curated stories, prompts, and craft ideas',
      icon: '📖',
    },
    {
      title: 'Activity Bank',
      description: 'Screen-free play and learning activities for all ages',
      icon: '🎨',
    },
    {
      title: 'Local First',
      description: 'Your data stays on your device, no cloud required',
      icon: '🔒',
    },
  ]

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-serif font-bold text-center text-warm-rust mb-12">
          Core Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="card">
              <div className="text-4xl mb-3">{feature.icon}</div>
              <h3 className="text-xl font-serif font-semibold text-warm-rust mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
