function Pagination({ page, totalPages, onChange }) {
  return (
    <nav className="pagination" aria-label="Pagination">
      <button type="button" onClick={() => onChange(page - 1)} disabled={page <= 1}>
        ← Précédent
      </button>
      <span className="pagination-info">
        Page <strong>{page}</strong> / {totalPages}
      </span>
      <button type="button" onClick={() => onChange(page + 1)} disabled={page >= totalPages}>
        Suivant →
      </button>
    </nav>
  )
}

export default Pagination
