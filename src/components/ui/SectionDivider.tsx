export function SectionDivider() {
  return (
    <div className="relative h-[200px] -my-[100px] z-20 pointer-events-none">
      <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
    </div>
  )
}
