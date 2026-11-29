import Layout from '../components/Layout'
import PlayButton from '../components/PlayButton'
import Seo from '../components/Seo'
import ThemeButton from '../components/ThemeButton'

/** One screen: a sun over still water that you can breathe along with. All CSS, no images. */
export default function Home() {
  return (
    <Layout>
      <Seo title="Pomalo: breathing and meditation for Android" description="Take it slow. Breathe. One-time purchase on Google Play." />
      <main className="sea">
        <div className="corner"><ThemeButton /></div>
        <h1>Pomalo</h1>
        <div className="sun" aria-hidden="true" />
        <p className="breath" aria-hidden="true"><span className="in">breathe in</span><span className="out">breathe out</span></p>
        <div className="below">
          <p>Take it slow. Breathe.</p>
          <PlayButton />
        </div>
      </main>
    </Layout>
  )
}
