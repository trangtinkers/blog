import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"
import { field, getPostType } from "./postTypes"
import { formatDate, getDate } from "./Date"

/**
 * The attribution line under a saved quote. The quote itself is the note body
 * (write it as a normal markdown blockquote), so this belongs in `afterBody`.
 *
 * Frontmatter:
 *   type: quotation
 *   source:     required — who said it
 *   source_url: optional — link for the source
 *   context:    optional — where/when, appended after the source
 *
 * Modelled on Simon Willison's templates/quotation.html: a bold "— source"
 * cite line, then an `entryFooter` saying when it was posted.
 */
const Quotation: QuartzComponent = ({ fileData, cfg, displayClass }: QuartzComponentProps) => {
  if (getPostType(fileData) !== "quotation") return null

  const source = field(fileData, "source")
  if (!source) return null

  const sourceUrl = field(fileData, "source_url")
  const context = field(fileData, "context")
  const posted = getDate(cfg, fileData)

  return (
    <div class={classNames(displayClass, "quotation-meta")}>
      <p class="quotation-cite">
        {"— "}
        {sourceUrl ? (
          <a href={sourceUrl} class="external" rel="noopener noreferrer">
            {source}
          </a>
        ) : (
          source
        )}
        {context && (
          <>
            , <span class="quotation-context">{context}</span>
          </>
        )}
      </p>
      {posted && <div class="quotation-footer">Posted {formatDate(posted, cfg.locale)}</div>}
    </div>
  )
}

Quotation.css = `
.quotation-cite {
  margin: -0.5rem 0 1rem 0;
  text-indent: 16px;
  font-weight: bold;
}

.quotation-cite .quotation-context {
  font-weight: normal;
}

.quotation-footer {
  font-size: 0.9em;
  margin-top: 1em;
  border-top: 1px solid var(--lightgray);
  padding-top: 0.5em;
  color: var(--darkgray);
}
`

export default (() => Quotation) satisfies QuartzComponentConstructor
