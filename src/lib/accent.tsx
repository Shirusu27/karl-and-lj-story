/** Wraps the first occurrence of `accent` in a styled span so headlines can colour one phrase. */
export function renderAccent(text: string, accent: string, className = 'accent') {
  const index = accent ? text.indexOf(accent) : -1;
  if (index < 0) return text;

  return (
    <>
      {text.slice(0, index)}
      <span className={className}>{accent}</span>
      {text.slice(index + accent.length)}
    </>
  );
}
