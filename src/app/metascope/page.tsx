import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Metascope",
  description:
    "A local-first desktop inspector for image metadata. Inspect, search, and export image metadata without modifying or uploading your files.",
};

const formats = [
  "JPEG",
  "PNG",
  "HEIC / HEIF",
  "WebP",
  "TIFF",
  "GIF",
  "AVIF",
  "BMP",
  "DNG",
  "CR2 / CR3",
  "NEF",
  "ARW",
  "ORF",
  "RW2",
];

export default function Metascope() {
  return (
    <main className="site-main metascope-main">
      <article className="metascope-content">
        <header className="metascope-hero">
          <h1>Metascope</h1>
          <p className="metascope-lead">
            See what is inside your images. Keep them on your device.
          </p>
          <p className="metascope-intro">
            Metascope is a local-first image inspector for photographers,
            archivists, and anyone who wants to know what is actually stored in
            a file. Inspect EXIF, camera, GPS, IPTC, XMP, software, and general
            file properties in one searchable interface. Your originals stay
            untouched, and your images are never uploaded.
          </p>
          <div className="metascope-links">
            <a
              className="metascope-text-link"
              href="https://github.com/nexi449/Metascope"
              rel="noreferrer"
              target="_blank"
            >
              Explore the project on GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
        </header>

        <figure className="metascope-showcase">
          <a
            aria-label="Open the Metascope overview screenshot"
            href="/overview.png"
            rel="noreferrer"
            target="_blank"
          >
            <Image
              alt="Metascope overview with options to inspect an image, analyze a batch, and view privacy settings"
              height={750}
              priority
              src="/overview.png"
              width={1100}
            />
          </a>
          <figcaption>
            Open an image with the file picker or drag and drop it into the app.
          </figcaption>
        </figure>

        <section aria-label="Metascope features" className="metascope-features">
          <article className="metascope-feature">
            <a
              aria-label="Open the Metascope image inspector screenshot"
              className="metascope-feature-image"
              href="/inspector-gps.png"
              rel="noreferrer"
              target="_blank"
            >
              <Image
                alt="Image inspector displaying a preview alongside searchable metadata and GPS details"
                height={750}
                src="/inspector-gps.png"
                width={1100}
              />
            </a>
            <div className="metascope-feature-copy">
              <p className="metascope-eyebrow">01 / Inspect</p>
              <h2>Get the details, not guesses.</h2>
              <p>
                Browse file properties and metadata groups, search for tags,
                expand long values, and copy a single value or a complete
                section. Metascope reports only what is present in the selected
                file: it never estimates a missing camera, date, or location.
              </p>
              <p>
                If GPS coordinates exist, you can review them in the app. A map
                opens only after you confirm; only then are coordinates sent to
                OpenStreetMap.
              </p>
            </div>
          </article>

          <article className="metascope-feature metascope-feature-reverse">
            <a
              aria-label="Open the Metascope batch analysis screenshot"
              className="metascope-feature-image"
              href="/batch-analysis.png"
              rel="noreferrer"
              target="_blank"
            >
              <Image
                alt="Batch analysis table showing file formats, resolutions, sizes, camera information, GPS, and processing status"
                height={750}
                src="/batch-analysis.png"
                width={1100}
              />
            </a>
            <div className="metascope-feature-copy">
              <p className="metascope-eyebrow">02 / Batch analysis</p>
              <h2>Review a whole folder at once.</h2>
              <p>
                Analyze multiple images together and keep track of each file
                with individual statuses. Sort or filter the results, open a
                row for its full metadata, and export selected records to JSON
                or CSV wherever you choose.
              </p>
              <p>
                One file failing does not stop the rest of the batch.
              </p>
            </div>
          </article>

          <article className="metascope-feature">
            <a
              aria-label="Open Metascope privacy settings screenshot"
              className="metascope-feature-image"
              href="/settings-privacy.png"
              rel="noreferrer"
              target="_blank"
            >
              <Image
                alt="Metascope settings showing local processing, read-only originals, and explicit GPS map confirmation"
                height={750}
                src="/settings-privacy.png"
                width={1100}
              />
            </a>
            <div className="metascope-feature-copy">
              <p className="metascope-eyebrow">03 / Privacy</p>
              <h2>Your images stay yours.</h2>
              <p>
                Inspection and export happen on your device. Metascope has no
                accounts, image uploads, analytics, or telemetry, and it never
                modifies the original files. Recent file paths are stored
                locally to make reopening them easier; image contents and
                extracted metadata are not saved there.
              </p>
            </div>
          </article>
        </section>

        <section aria-labelledby="metascope-formats" className="metascope-formats">
          <div>
            <p className="metascope-eyebrow">Built for images and RAW files</p>
            <h2 id="metascope-formats">Supported formats</h2>
            <p>
              ExifTool checks the file contents instead of trusting the
              extension. Metadata availability varies by format and file.
            </p>
          </div>
          <ul className="metascope-format-list">
            {formats.map((format) => (
              <li key={format}>{format}</li>
            ))}
          </ul>
        </section>
      </article>
    </main>
  );
}
