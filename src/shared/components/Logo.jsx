export default function Logo({ taille = 38 }) {
  return (
    <svg width={taille} height={taille} viewBox="0 0 44 44" fill="none">
      <path d="M22 6L6 13.5L22 21L38 13.5L22 6Z" fill="#FFFFFF" />
      <path d="M12 17.5V23C12 25.5 16.5 27.5 22 27.5C27.5 27.5 32 25.5 32 23V17.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 29.5C12.5 28 17.5 28.5 22 31.5C26.5 28.5 31.5 28 36 29.5V37.5C31.5 36 26.5 36.5 22 39C17.5 36.5 12.5 36 8 37.5V29.5Z" stroke="#FFFFFF" strokeWidth="2.2" strokeLinejoin="round" />
    </svg>
  )
}