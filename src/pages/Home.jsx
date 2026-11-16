
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { searchRecipes } from '../services/recipeApi.js'
import { useBookmarks } from '../hooks/useBookmarks.js'
import SearchBar from '../components/common/SearchBar.jsx'
import SectionHeading from '../components/common/SectionHeading.jsx'
import Skeleton from '../components/common/Skeleton.jsx'
import RecipeGrid from '../components/recipes/RecipeGrid.jsx'
import CategorySection from '../components/home/CategorySection.jsx'
import WhyChooseUs from '../components/home/WhyChooseUs.jsx'
import Newsletter from '../components/home/Newsletter.jsx'

function Home() {
  const [popular, setPopular] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const { bookmarks, toggleBookmark } = useBookmarks()
  const navigate = useNavigate()

  useEffect(() => {
    const controller = new AbortController()

    async function fetchPopularRecipes() {
      try {
        setLoading(true)
        setError('')

        const results = await searchRecipes('pizza', {
          signal: controller.signal,
        })

        setPopular(results)
      } catch (requestError) {
        if (controller.signal.aborted) return

        setError(
          requestError.message || 'Unable to load popular recipes.'
        )
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchPopularRecipes()

    return () => {
      controller.abort()
    }
  }, [])

  function handleSearch(query) {
    navigate(`/recipes?search=${encodeURIComponent(query)}`)
  }

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">
            <span /> GOOD FOOD, GATHERED
          </p>

          <h1>
            Discover recipes
            <br />
            that make every
            <br />
            <em>meal special.</em>
          </h1>

          <p className="hero-description">
            A little inspiration, a pinch of something new, and meals worth
            slowing down for.
          </p>

          <SearchBar onSearch={handleSearch} compact />

          <Link className="hero-cta" to="/recipes">
            Explore all recipes <span>↗</span>
          </Link>

          <div className="hero-note">
            <span>✳</span>
            <div>
              <b>Made for real life</b>
              <small>Simple ideas, unforgettable meals</small>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85"
            alt="Freshly prepared colorful meal on a table"
          />

          <div className="photo-label">
            <span>01 / 06</span>
            <b>
              Good things are
              <br />
              always in season.
            </b>
          </div>

          <span className="hero-stamp">
            SAVOR
            <br />
            SLOWLY
          </span>
        </div>

        <span className="hero-sparkle">✳</span>
      </section>

      <section className="section popular-section">
        <SectionHeading
          eyebrow="A FEW GOOD THINGS"
          title={
            <>
              Popular <em>right now.</em>
            </>
          }
          description="Recipes our community keeps coming back to."
          action={
            <button
              className="text-link"
              onClick={() => navigate('/recipes')}
            >
              View all recipes <span>↗</span>
            </button>
          }
        />

        {error ? (
          <p className="error-message">{error}</p>
        ) : loading ? (
          <Skeleton />
        ) : (
          <RecipeGrid
            recipes={popular.slice(0, 4)}
            bookmarks={bookmarks}
            onBookmark={toggleBookmark}
          />
        )}
      </section>

      <CategorySection />
      <WhyChooseUs />
      <Newsletter />
    </>
  )
}

export default Home
