/** Raised off-white panel for V2 content (navy type on light ground). */
export default function V2Surface({ as: Tag = "div", className = "", children }) {
  return <Tag className={`v2-surface ${className}`.trim()}>{children}</Tag>;
}