import Hero from '@/components/ScrollHero';
import Collection from '@/components/sections/Collection';
import Lookbook from '@/components/sections/Lookbook';
import Material from '@/components/sections/Material';
import Testimonials from '@/components/sections/Testimonials';
import Order from '@/components/sections/Order';
import Footer from '@/components/sections/Footer';
import {
  HERO_FRAMES,
  HERO_KEYFRAMES,
  HERO_KEYFRAMES_MOBILE,
  HERO_MODE,
} from '@/config/hero';

export default function Home() {
  return (
    <main>
      <Hero
        options={
          HERO_MODE === 'frames'
            ? {
                mode: 'frames',
                frames: HERO_FRAMES,
                keyframes: HERO_KEYFRAMES,
                mobileKeyframes: HERO_KEYFRAMES_MOBILE,
              }
            : { mode: 'keyframes', keyframes: HERO_KEYFRAMES, mobileKeyframes: HERO_KEYFRAMES_MOBILE }
        }
      />
      <Collection />
      <Lookbook />
      <Material />
      <Testimonials />
      <Order />
      <Footer />
    </main>
  );
}
