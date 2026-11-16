function BookmarkButton({ saved, onClick }) {
  return (
    <button
      className={`bookmark-button ${saved ? 'saved' : ''}`}
      onClick={onClick}
      aria-label={saved ? 'Remove bookmark' : 'Save recipe'}
      type="button"
    >
      {saved ? '♥' : '♡'}
    </button>
  )
}

export default BookmarkButton
