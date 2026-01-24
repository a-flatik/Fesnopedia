import { QuartzFilterPlugin } from "../types"

export interface Options {
  /**
   * The folder path to exclude (e.g., "private" or "journals/drafts").
   * It should be relative to your content folder.
   */
  folder: string
}

export class ExcludeFolder extends QuartzFilterPlugin<Options> {
  name = "ExcludeFolder"

  constructor(opts?: Options) {
    super(opts)
  }

  // This is the core method that decides if a file should be published.
  shouldPublish(_ctx, content) {
    // Get the slug (the file's path without the .md extension)
    const slug = content.slug

    // If the slug starts with the target folder name, exclude it.
    // The '/' check ensures we match a folder, not just a filename prefix.
    if (slug?.startsWith(`🛠️ Служебное/`)) {
      return false // Do NOT publish
    }
    return true // Publish all other files
  }
}