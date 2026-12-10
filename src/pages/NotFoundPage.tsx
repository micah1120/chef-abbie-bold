import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-lg flex-col items-center justify-center px-4 py-24 text-center">
      <p className="text-sm font-medium uppercase tracking-[0.25em] text-muted-foreground">
        404
      </p>
      <h1 className="mt-3 font-heading text-4xl leading-tight">Page not found</h1>
      <p className="mt-4 text-muted-foreground">
        That page is not on the menu. Head home or book Chef Abbie for your next gathering.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex bg-primary px-6 py-3 text-sm font-bold uppercase tracking-[0.2em] text-primary-foreground"
        >
          Home
        </Link>
        <Link
          to="/contact"
          className="inline-flex border border-border px-6 py-3 text-sm font-bold uppercase tracking-[0.2em]"
        >
          Book Chef
        </Link>
      </div>
    </section>
  )
}
