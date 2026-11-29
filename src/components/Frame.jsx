export default function Frame({ type = 'black', mat = false, children }) {
  return (
    <div className={`frame frame-${type}`}>
      {mat ? (
        <div className="mat">
          <div className="bevel">{children}</div>
        </div>
      ) : (
        <div className="bevel">{children}</div>
      )}
    </div>
  );
}
