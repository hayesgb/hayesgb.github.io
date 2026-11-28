# Spec Delta

## Purpose

Lists the site author's granted and published patents, grouped by field, so visitors can open each patent's public record and see the author named as an inventor.

## ADDED Requirements

### Requirement: Patent links resolve to the named patent
Every patent entry on the patents page SHALL link to a public patent record that loads successfully and is for the same patent number the entry's label shows.

#### Scenario: Visitor follows a patent link
- **WHEN** a visitor follows any patent link on `/patents/`
- **THEN** the destination responds with HTTP 200 and a patent record page, not an error or placeholder body such as "Fixed response content"
- **AND** the record's publication number matches the number in the entry's label

#### Scenario: Retired endpoint is not used
- **WHEN** the patents page source is inspected
- **THEN** no link points at `ppubs.uspto.gov/dirsearch-public/print/downloadPdf/`

### Requirement: Linked patents list the author as an inventor
Every linked patent record SHALL list Gregory B. Hayes, in any recorded spelling such as "Gregory Bryant Hayes" or "Gregory B. Hayes", among its inventors.

#### Scenario: Inventor check on each record
- **WHEN** the inventor list on each linked patent record is read
- **THEN** it includes a Gregory B. Hayes name variant

### Requirement: Links use a canonical, query-free form
Patent links SHALL use one canonical URL form per patent, with the full publication number and kind code and no leftover search query parameters.

#### Scenario: No search query strings
- **WHEN** the patents page source is inspected
- **THEN** no patent link contains a `?oq=` or other query string

### Requirement: Consistent patent labels
Each patent entry label SHALL use the format `US <number> <kind code> -- <Title>`.

#### Scenario: Label format
- **WHEN** the rendered patents page is viewed
- **THEN** every entry label matches `US <digits> <kind code> -- <title>`, for example `US 8758888 B2 -- Crosslinkable Imide Polyester Coating`

### Requirement: Page structure preserved
The patents page SHALL keep its existing sections (Machine Learning / AI, Coatings, Polymers) and list the same 13 patents in the same order.

#### Scenario: Same patents and sections
- **WHEN** the updated page is compared with the previous version
- **THEN** it has the same three section headings and the same 13 patent numbers in the same order
