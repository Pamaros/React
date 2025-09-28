function Button({ text , link, className = "" }) {
  return <button className={className} onClick={() => window.open(link, "_self")}>{text}</button>;
}

export default Button;
