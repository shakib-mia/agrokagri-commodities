# AgroKagri Commodities website

    npm ci
    npm run dev      # local
    npm run build    # production

## Before launch: confirm with the client

The content and developer handoff document was not supplied. Copy comes from the earlier version
of the site, partly reworded, and none of it has been checked against a source.

- [ ] CEO name, title and exact quotation
- [ ] HSBC Export Excellence Award: exact name and year
- [ ] "Associate of a group of companies" and the group's decade of experience
- [ ] Wording under each of the six commitments, category descriptions and hero copy
- [ ] "Reputed vendors" sourcing statement
- [ ] Target buyer types named in the hero (taken from the project brief)
- [ ] Calls to action that promise a reply about availability, specifications and packing
- [ ] Office and registered addresses, phone and mobile numbers, Facebook link, domain
- [ ] Destination list, and which markets are active now
- [ ] The 25 product names and their categories

Left out until confirmed: the Gmail and Hotmail addresses, the fax number, "award-winning exporter"
and "100% export oriented".

## Connect the enquiry form

Set `NEXT_PUBLIC_FORM_ENDPOINT` (before building) to a form service URL that accepts a multipart
POST, returns a 2xx status only on success, and allows requests from the site's domain.
Without it, the form opens a draft in the visitor's email app and says it has not been sent.
Send a real test enquiry after connecting it. Add spam protection at the service.

## Photos

`npm run dev` and `npm run build` first run `npm run photos`, which downloads the Unsplash photos
listed in `scripts/photos.json` into `public/images`. This needs internet access on that machine.
They were chosen from Unsplash's page descriptions and have **not been viewed**: check each one
after the first download. Licence: https://unsplash.com/license

To replace one, put your own file in `public/images`, or change its ID in `scripts/photos.json`
and delete the old file. See `public/images/README.md` for slot names.

No photo yet (these show a text tile): frozen fish, betel nuts, raw cashew nuts, yellow maize,
dried turmeric, zedoary roots, all four seeds, raw jute, jute yarn, crushed cow bone, omasum,
food containers. The packing and logistics slots are also empty.

## Product pages

All are `noindex, follow` and left out of the sitemap. Add `details` to a product in
`lib/products.ts` (verified facts only) to index it.
# agrokagri-commodities
