export default function Loader({ label = 'Finding great movies...' }) {
  return <div className="loader-wrap" role="status"><span className="spinner" /><p>{label}</p></div>
}
