import social01 from '../assets/social/social-01.png'
import social02 from '../assets/social/social-02.png'
import social03 from '../assets/social/social-03.png'
import social04 from '../assets/social/social-04.png'
import social05 from '../assets/social/social-05.png'
import social06 from '../assets/social/social-06.png'
import social07 from '../assets/social/social-07.png'
import social08 from '../assets/social/social-08.png'
import social09 from '../assets/social/social-09.png'

const PORTRAITS = [
  { src: social01, alt: 'A smiling learner with curly hair against a warm gold background' },
  { src: social02, alt: 'A learner laughing while wearing a wide-brim hat' },
  { src: social03, alt: 'A smiling learner with long dark hair' },
  { src: social04, alt: 'A smiling learner in a light denim jacket' },
  { src: social05, alt: 'A learner with arms crossed against a gold background' },
  { src: social06, alt: 'A black and white tuxedo cat' },
  { src: social07, alt: 'A smiling learner with arms crossed against a coral background' },
  { src: social08, alt: 'A learner in a green sweater looking at a phone' },
  { src: social09, alt: 'A learner smiling against a soft green background' },
]

export function SocialActivitySection() {
  return (
    <section className="bg-[#45397c] py-28 lg:py-36">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="order-2 grid w-full max-w-[340px] grid-cols-3 gap-2.5 sm:max-w-[360px] sm:gap-3 lg:order-1">
          {PORTRAITS.map((portrait) => (
            <img
              key={portrait.src}
              src={portrait.src}
              alt={portrait.alt}
              className="aspect-square w-full rounded-2xl object-cover shadow-lg shadow-black/25"
            />
          ))}
        </div>
        <div className="order-1 lg:order-2">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#E2D6F8]">Human connection</p>
          <p className="mt-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#E2D6F8]/90">
            Why connect-ED, not an AI app?
          </p>
          <h2 className="mt-3 max-w-xl font-display text-3xl leading-tight text-white sm:text-4xl">
            Because speaking is a social (not solo) activity
          </h2>
          <p className="mt-5 max-w-xl text-lg text-white/90">
            Learners build a personal network and always have interested practice partners.
          </p>
          <p className="mt-4 max-w-xl text-white/90">
            Every exercise focuses on speaking English as a social language—improving fluency means
            understanding the real context of the words and phrases you use.
          </p>
        </div>
      </div>
    </section>
  )
}
