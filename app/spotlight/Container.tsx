import clsx from "clsx";

// Spotlight's inner column stays aligned while the photos run to the viewport edges.
export function Container({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div className={clsx("sm:px-8", className)} {...props}>
      <div className="mx-auto w-full max-w-7xl lg:px-8">
        <div className="relative px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-5xl">{children}</div>
        </div>
      </div>
    </div>
  );
}
