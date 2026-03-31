
export const Card = ({ children, className='' }) => (
  <div className={`border rounded-xl shadow-sm ${className}`}>{children}</div>
);
export const CardContent = ({ children, className='' }) => (
  <div className={className}>{children}</div>
);
