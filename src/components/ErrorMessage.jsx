function ErrorMessage({ message = 'Une erreur est survenue.' }) {
  return (
    <div className="error-message" role="alert">
      <strong>Oups !</strong>
      <p>{message}</p>
    </div>
  )
}

export default ErrorMessage
