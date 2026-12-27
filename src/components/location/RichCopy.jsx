import { Link } from 'react-router-dom';

// Render draft markdown: **bold** and [label](/path). Used on Batch 2 pages so
// the client copy matches the prerendered HTML.
export default function RichCopy({ text }) {
  if (!text) return null;
  const parts = [];
  const re = /\*\*(.+?)\*\*|\[([^\]]+)\]\((\/[^)]+)\)/g;
  let last = 0;
  let m;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[1]) parts.push(<strong key={`b${i++}`}>{m[1]}</strong>);
    else parts.push(<Link key={`a${i++}`} to={m[3]}>{m[2]}</Link>);
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}
