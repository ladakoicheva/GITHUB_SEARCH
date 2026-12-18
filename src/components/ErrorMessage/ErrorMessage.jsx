export default function ErrorMessage({ errorClass, error }) {
  return (
    <div className={errorClass}>{error}</div>
  )
}
