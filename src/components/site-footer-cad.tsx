import { cn } from "@/lib/utils"
import { ArMark } from "@/components/ar-mark"
import { SiteFooterInteractiveLogotype } from "@/components/site-footer-brand"
import { SOCIAL } from "@/features/portfolio/data/social-links"
import { USER } from "@/features/portfolio/data/user"

/**
 * Footer laid out as the title block of an engineering drawing.
 */
export function SiteFooterCad() {
  const year = new Date().getFullYear()
  const date = new Date().toISOString().slice(0, 10)

  return (
    <footer className="max-w-screen overflow-x-clip px-2">
      <div className="mx-auto border-x border-x-line md:max-w-3xl">
        <div className="screen-line-top screen-line-bottom before:z-1">
          <div className="stripe-divider h-12" />
        </div>

        <div className="relative">
          <div className="screen-line-bottom flex flex-wrap items-baseline gap-x-4 gap-y-1 px-4 py-3 text-sm">
            <span className="font-medium">{USER.displayName}</span>
            <span className="text-muted-foreground">
              Portfolio, drawn to scale.
            </span>
          </div>

          <dl className="grid grid-cols-2 gap-px bg-line font-mono md:grid-cols-4">
            <Field label="Drawn by">{USER.initials}</Field>

            <Field label="Drawing no.">
              {USER.initials}-{year}-001
            </Field>

            <Field label="Date">
              <time dateTime={date}>{date}</time>
            </Field>

            <Field label="Scale">1:1</Field>

            <Field label="Sheet">1 of 1</Field>

            <Field label="Now building">{USER.nowBuilding}</Field>

            <Field className="col-span-2" label="Coordinates">
              {USER.coordinates} · Gwalior, IN
            </Field>

            <Field label="Currently learning">
              <ul className="flex flex-col gap-1">
                {USER.currentlyLearning.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Field>

            <Field label="Social">
              <ul className="flex flex-col gap-1">
                <li>
                  <FooterLink href={SOCIAL.github.href}>GitHub</FooterLink>
                </li>
                <li>
                  <FooterLink href={SOCIAL.linkedin.href}>LinkedIn</FooterLink>
                </li>
                <li>
                  <FooterLink href={SOCIAL.x.href}>X</FooterLink>
                </li>
                <li>
                  <FooterLink href={SOCIAL.leetcode.href}>LeetCode</FooterLink>
                </li>
              </ul>
            </Field>

            <Field className="col-span-2" label="Material">
              <ul className="-mx-4 grid grid-cols-2 gap-x-px gap-y-1">
                {USER.material.map((name) => (
                  <li className="px-4" key={name}>
                    {name}
                  </li>
                ))}
              </ul>
            </Field>

            <Field className="col-span-2 md:col-span-4" label="Approved by">
              <div className="flex h-full flex-col justify-end gap-2">
                <span className="font-handwritten text-3xl/none text-blue-900 dark:text-foreground">
                  {USER.firstName}
                </span>
                <span className="flex items-center gap-2 border-t border-line pt-2 font-sans text-sm/none font-medium tracking-wide uppercase">
                  <ArMark className="h-2.5" />
                  {USER.displayName}
                </span>
              </div>
            </Field>
          </dl>
        </div>
      </div>

      <SiteFooterInteractiveLogotype />

      <div className="h-(--fade-bottom-height)" />
      <div className="pb-[env(safe-area-inset-bottom,0)]" />
    </footer>
  )
}

function FooterLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  return (
    <a className="link-underline" href={href} target="_blank" rel="noopener">
      {children}
    </a>
  )
}

function Field({
  className,
  label,
  children,
}: {
  className?: string
  label: string
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-col gap-1 bg-background px-4 py-3",
        className
      )}
    >
      <dt className="text-[0.625rem]/4 font-medium tracking-wider text-muted-foreground uppercase">
        {label}
      </dt>
      <dd className="flex-1 text-sm">{children}</dd>
    </div>
  )
}
