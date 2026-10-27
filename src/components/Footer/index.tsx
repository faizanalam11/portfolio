import { siteConfig, socialLinks } from "@/content/site";

const Footer = () => {
  return (
    <footer className="mx-auto w-full max-w-2xl px-4 sm:px-6">
      <div className="flex flex-col gap-4 border-t border-border py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {siteConfig.name} · Built with Next.js &amp; Tailwind CSS ·{" "}
          <a
            href={siteConfig.repo}
            target="_blank"
            rel="noreferrer"
            className="underline decoration-border underline-offset-4 transition-colors hover:text-foreground"
          >
            Source
          </a>
        </p>
        <ul className="flex gap-4">
          {socialLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-foreground"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
