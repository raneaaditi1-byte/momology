function MenuCard({ item, onAdd }) {
  const single = item.options.length === 1;

  const addOption = (o) => {
    let name = `${item.name} (${o.label})`;
    if (single) name = item.name;
    if (item.plain) name = o.label; 
    onAdd({ id: o.id, name, price: o.price });
  };

  return (
    <article className="card">
      {item.best && <span className="tag">Best seller</span>}
      {item.image ? (
        <img className="card-img" src={item.image} alt={item.name} loading="lazy" />
      ) : (
        <div className="card-img placeholder">🥟</div>
      )}
      <div className="card-body">
        <h3>{item.name}</h3>
        <p className="muted">{item.desc}</p>
        <ul className="options">
          {item.options.map((o) => (
            <li key={o.id}>
              <span className="opt-name">
                <span className={`dot ${o.diet}`}></span>
                {!single && o.label}
              </span>
              <strong>₹{o.price}</strong>
              <button className="btn small" onClick={() => addOption(o)}>Add</button>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default MenuCard;