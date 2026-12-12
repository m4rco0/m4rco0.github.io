export default function Panel({ command, id, className = '', children, ...rest }) {
  return (
    <div className={`panel ${className}`.trim()} {...rest}>
      <div className="panel__bar">
        <span className="panel__cmd">&gt; {command}</span>
        <span className="panel__id">{id}</span>
      </div>
      {children}
    </div>
  )
}
