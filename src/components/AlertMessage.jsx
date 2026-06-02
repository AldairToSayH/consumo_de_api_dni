function AlertMessage({ children, type = 'info' }) {
  return <div className={`alert-message alert-${type}`}>{children}</div>;
}

export default AlertMessage;
