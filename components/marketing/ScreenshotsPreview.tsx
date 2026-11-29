import fs from "node:fs";
import path from "node:path";
import Image from "next/image";

const IMAGE_EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".webp"]);

export function ScreenshotsPreview() {
  const screensDir = path.join(process.cwd(), "public", "screens");
  let files: string[] = [];

  try {
    if (fs.existsSync(screensDir)) {
      files = fs
        .readdirSync(screensDir)
        .filter((file) => IMAGE_EXTENSIONS.has(path.extname(file).toLowerCase()))
        .sort();
    }
  } catch {
    files = [];
  }

  // Hide the entire section if no screenshots are present
  if (files.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="screens-heading" className="border-t border-line">
      <div className="container-page py-16 md:py-20">
        <div className="max-w-xl">
          <h2 id="screens-heading" className="text-headline">
            Inside the platform
          </h2>
          <p className="mt-3 text-muted">
            A look at the creator and brand dashboards.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {files.map((file) => {
            const label = file
              .replace(/\.[^.]+$/, "")
              .replace(/[-_]+/g, " ")
              .trim();
            return (
              <figure
                key={file}
                className="overflow-hidden rounded-lg border border-line bg-surface shadow-panel"
              >
                <Image
                  src={`/screens/${file}`}
                  alt={`HRIX dashboard screenshot: ${label}`}
                  width={1200}
                  height={750}
                  className="h-auto w-full object-cover"
                />
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
