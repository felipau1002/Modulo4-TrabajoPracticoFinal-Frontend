import { Link } from "react-router"
import { useThemeContext } from "../../contexts/ThemeContext.jsx"


export default function Footer() {

  const { theme, toggleTheme } = useThemeContext()

  return (
    <footer className="mt-auto border-t border-app-border bg-app-surface px-5 py-5">
      <div className="mx-auto flex w-full max-w-280 flex-wrap items-center justify-between gap-4 text-xs text-app-muted">
        <p>© 2025 GameShelf. Tu colección, a tu manera.</p>
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
          >
            <span>{theme === "dark" ? "☼" : "☾"}</span>
          </button>
        </div>
      </div>
    </footer>
  )
}
