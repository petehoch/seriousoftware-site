# seriousoftware-site
Web site for Seriousoftware

## Search engine registration

After the reviewed changes are published, open [the sitemap](https://seriousoftware.com/sitemap.xml) and [robots.txt](https://seriousoftware.com/robots.txt) in a private browser window. Confirm that the sitemap is XML and that its links load the expected live pages.

### Google Search Console

1. Sign in to [Search Console](https://search.google.com/search-console/). Open the property selector and choose **Add property**.
2. Choose **Domain**, enter `seriousoftware.com` without a scheme or path, and continue. Copy Google's TXT verification value.
3. In the GoDaddy DNS manager for this domain, add a new TXT record at the root (`@`) with that value. Keep existing records intact. Return to Google and choose **Verify**. If DNS has not updated yet, retry later. Keep the verification record after success.
4. Open **Sitemaps**. Submit `https://seriousoftware.com/sitemap.xml`. If a URL prefix is already filled in, enter just the missing portion. Check the status again after processing.
5. Use **URL inspection** to check the homepage, both products, and the Sudoku techniques guide. Check the selected canonical URL and request indexing for important new pages where needed.

Google documents [property setup](https://support.google.com/webmasters/answer/34592) and the [Sitemaps report](https://support.google.com/webmasters/answer/7451001).

### Bing Webmaster Tools

1. Sign in to [Bing Webmaster Tools](https://www.bing.com/webmasters/). Select **Import** from Google Search Console, review the permissions, select this site, and confirm the import. For separate verification, add `https://seriousoftware.com/` manually and follow Bing’s ownership instructions.
2. Open **Sitemaps**. Check for the imported sitemap and submit `https://seriousoftware.com/sitemap.xml` if absent.
3. Check processing status and use URL Inspection for the product and press pages. See [Bing’s site verification guide](https://www2.bing.com/webmasters/help/add-and-verify-site-12184f8b).

## Maintaining releases and press materials

- Check Apple's [U.S. lookup data](https://itunes.apple.com/lookup?id=6801034314,6839914165&country=us) for the initial release date, version, and download price. Check the [FetchBag](https://apps.apple.com/us/app/fetchbag/id6801034314) and [Seriousudoku](https://apps.apple.com/us/app/seriousudoku/id6839914165) listings for changes to subscriptions and platforms. Distinguish native versions from compatibility with the iPad app.
- Keep the landing page, SoftwareApplication JSON-LD, FAQ, press text, and ZIP overview in sync. Add dated announcements to `news/index.html` with a unique fragment for each release. Keep past release dates intact.
- Each press ZIP contains a plain-text overview and icon at the root and original PNGs under `screenshots/`. When assets change, update the individual links, rebuild the archive, compare its files with their sources, and update the displayed file size.
- Add new canonical pages to `sitemap.xml` and link them from related content. Exclude redirects, fragments and downloads. Check the live markup with the [Schema.org validator](https://validator.schema.org/) and [Rich Results Test](https://search.google.com/test/rich-results). Google [requires a rating or review](https://developers.google.com/search/docs/appearance/structured-data/software-app) for software app rich results. These pages deliberately omit both.
