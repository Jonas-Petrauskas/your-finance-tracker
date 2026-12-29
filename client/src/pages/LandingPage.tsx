import { LandingOrbitStage } from '../components/Landing/sections/LandingOrbitStage'
import { LandingScrollStory } from '../components/Landing/sections/LandingScrollStory'

export function LandingPage() {
  return (
    <main className="landing-page">
      <LandingOrbitStage />
      <LandingScrollStory />
    </main>
  )
}
