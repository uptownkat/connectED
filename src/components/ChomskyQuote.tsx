import chomskyTravel from '../assets/chomsky-travel.png'

export function ChomskyQuote() {
  return (
    <section className="bg-white py-24 lg:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 md:grid-cols-[220px_1fr] md:gap-12">
        <img
          src={chomskyTravel}
          alt="A traveler walking toward a white marble monument"
          className="aspect-square w-44 rounded-2xl object-cover shadow-md shadow-purple/10 md:w-full"
        />
        <figure>
          <p className="font-display text-6xl leading-none text-magenta" aria-hidden="true">
            “
          </p>
          <blockquote className="mt-2 max-w-3xl text-xl leading-relaxed text-ink/85 sm:text-2xl">
            A language is not just words. It's a culture, a tradition, a unification of a community, a
            whole history that creates what a community is. It's all embodied in a language.
          </blockquote>
          <figcaption className="mt-6 text-right">
            <p className="font-display text-lg text-magenta">Noam Chomsky</p>
            <p className="mt-1 text-sm text-ink/70">Professor, Public Intellectual, Linguistics</p>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
