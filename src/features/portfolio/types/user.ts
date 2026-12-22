export type User = {
  firstName: string
  lastName: string
  /** Preferred public-facing name */
  displayName: string
  /** Short form used in the footer and mark, e.g. "AR" */
  initials: string
  username: string
  bio: string
  /** Short phrases about the person, swapped in the profile header */
  taglines: string[]
  /** General location for display */
  address: string
  /** Latitude and longitude, shown in the footer title block */
  coordinates: string
  /** base64 encoded */
  emailB64: string
  jobTitle: string
  /** Rows shown at the top of the overview */
  jobs: {
    title: string
    company: string
    /** In-page anchor, e.g. "#education" */
    href: string
  }[]
  /** Rich about section; supports Markdown */
  about: string
  /** Profile picture for the dark theme */
  avatar: string
  /** Line-drawing profile picture for the light theme */
  avatarLight: string
  /** Audio URL for name pronunciation; the button renders only when set */
  namePronunciationUrl?: string
  keywords: string[]
  /** Time zone in IANA format */
  timeZone: string
  nowBuilding: string
  currentlyLearning: string[]
  /** Short tool list for the footer "Material" cell */
  material: string[]
}
