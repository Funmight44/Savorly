import RecipeCard from './RecipeCard.jsx'

function RecipeGrid({ recipes, bookmarks, onBookmark }) {
  return (
    <div className="recipe-grid">
      {recipes.map((recipe) => (
        <RecipeCard
          key={recipe.id}
          recipe={recipe}
          saved={bookmarks.some((item) => item.id === recipe.id)}
          onBookmark={onBookmark}
        />
      ))}
    </div>
  )
}

export default RecipeGrid
