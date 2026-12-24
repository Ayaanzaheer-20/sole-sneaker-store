import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

function About() {
  return (
    <section aria-labelledby="story-title" className="page-section">
      <p className="eyebrow">A clearer way to find your next pair</p>
      <h1 id="story-title">OUR STORY</h1>
      <p>
        The right pair does more than finish an outfit. It carries you through
        long days, new places, familiar routines, and whatever comes next.
      </p>
      <p>
        SOLE brings together sneakers from the brands people know and love,
        across everyday, running, and lifestyle styles. We make it easier to
        explore the details, compare your options, and find a pair that feels
        like yours.
      </p>
      <p>
        No complicated rules. Just a considered collection, useful details, and
        more ways to find your next step.
      </p>
      <Link className="button button-dark" to="/shop">
        Explore the collection <ArrowRight aria-hidden="true" size={16} />
      </Link>
    </section>
  )
}

export default About
