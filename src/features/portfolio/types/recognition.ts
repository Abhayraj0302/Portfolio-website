export type RecognitionEntry = {
  key: string
  title: string
  /** e.g. "Award", "Certificate" */
  kind: string
  issuer?: string
  /** "MM.YYYY" */
  date?: string
  link?: string
  description?: string
}
