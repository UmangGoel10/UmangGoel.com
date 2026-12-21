import { stack } from "@/app/portfolio";
import { type Brand, BrandIcon } from "@/components/brand-icons";
import { Section } from "@/components/section";

const logos: Record<string, Brand> = {
  Python: "python",
  TypeScript: "typescript",
  "C++": "cplusplus",
  Java: "openjdk",
  React: "react",
  "Next.js": "nextdotjs",
  Bun: "bun",
  FastAPI: "fastapi",
  PyTorch: "pytorch",
  "scikit-learn": "scikitlearn",
  LangGraph: "langgraph",
  NumPy: "numpy",
  Git: "git",
  Docker: "docker",
  MySQL: "mysql",
  Supabase: "supabase",
};

// After the reference's uses page: numbered categories, tools as grey mono chips.
export function Stack() {
  return (
    <Section id="stack" title="stack.">
      <div className="divide-y divide-border">
        {stack.map(({ label, tools }, index) => {
          const id = `stack-${label.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}`;

          return (
            <div key={label} className="grid items-start gap-y-2 py-4 sm:grid-cols-[10rem_1fr]">
              <p id={id} data-role="category" className="text-sm leading-5 text-muted-foreground">
                <span data-role="index" aria-hidden="true" className="mr-1.5 font-mono text-muted-foreground/50 select-none">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {label}
              </p>
              <ul aria-labelledby={id} className="flex flex-wrap gap-1.5 sm:pl-4">
                {tools.map((tool) => (
                  <li key={tool} className="flex">
                    <span
                      data-chip=""
                      className="inline-flex h-5 items-center gap-1.5 rounded-full bg-secondary px-2 py-0.5 font-mono text-xs font-medium whitespace-nowrap text-secondary-foreground"
                    >
                      {logos[tool] && <BrandIcon name={logos[tool]} className="size-3 shrink-0" />}
                      {tool}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
