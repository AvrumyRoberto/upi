export function UPILogo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="relative">
        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
          <span className="text-primary-foreground font-bold text-lg">U</span>
        </div>
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-accent rounded-full"></div>
      </div>
      <div className="flex flex-col">
        <span className="text-lg font-bold text-primary">UPI</span>
        <span className="text-xs text-muted-foreground -mt-1">Innovación</span>
      </div>
    </div>
  )
}
