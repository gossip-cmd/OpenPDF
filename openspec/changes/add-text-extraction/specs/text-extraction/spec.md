## ADDED Requirements

### Requirement: PDF Text Extraction
The system SHALL extract textual content from PDF documents with configurable strategies.
Defaults and scope:
- Default layout strategy: `preserve-lines`
- Page selection syntax: supports ranges and sets (e.g., `1-3,5,7-`, `odd`, `even`)
- Output formats: `text/plain` and `application/json` (with page and block positions)
- Column heuristic: SHOULD detect columns to approximate reading order when enabled

#### Scenario: Extract text from full document
- **WHEN** a user runs text extraction without page constraints
- **THEN** the system returns text of all pages in document order

#### Scenario: Extract text from page range
- **WHEN** a user specifies a page range (e.g., 3-10)
- **THEN** the system returns only the text within that range

#### Scenario: Extract text from complex selection
- **WHEN** a user specifies `1-3,5,7-` or `odd`/`even`
- **THEN** the system returns text according to the selection

#### Scenario: Handle encrypted PDF (no permission)
- **WHEN** the document is encrypted and extraction is not permitted
- **THEN** the system MUST fail with a permission error message

#### Scenario: Configurable layout strategy
- **WHEN** a layout strategy is provided (e.g., preserve-lines, reflow-paragraphs)
- **THEN** the output text MUST reflect the chosen strategy consistently

#### Scenario: Column heuristic for reading order
- **WHEN** column-aware mode is enabled
- **THEN** the system SHOULD approximate reading order across columns

#### Scenario: Output encoding selection
- **WHEN** an output encoding (e.g., UTF-8) is specified
- **THEN** the extracted text MUST be emitted in that encoding

#### Scenario: JSON output with positions
- **WHEN** `--format json` is specified
- **THEN** the system MUST include page, block id, bounding boxes and text

#### Scenario: Standard error codes
- **WHEN** extraction fails due to permission, empty page, encoding issue, timeout or OOM
- **THEN** the system MUST return a standardized error code and message


