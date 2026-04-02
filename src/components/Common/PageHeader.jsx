export function PageHeader({ title, subtitle, icon, action }) {
  return (
    <div className="page-header">
      <div className="page-header__content">
        {icon && <span className="page-header__icon">{icon}</span>}
        <div className="page-header__text">
          <h1 className="page-header__title">{title}</h1>
          {subtitle && <p className="page-header__subtitle">{subtitle}</p>}
        </div>
      </div>
      {action && <div className="page-header__action">{action}</div>}
    </div>
  );
}
