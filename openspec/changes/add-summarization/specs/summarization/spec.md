## ADDED Requirements

### Requirement: Document Summarization
The system SHALL summarize extracted text with configurable mode and chunking.

#### Scenario: Extractive mode
- **WHEN** mode is `extractive`
- **THEN** the system SHALL select salient sentences up to `--max-words`

#### Scenario: Generative mode
- **WHEN** mode is `generative`
- **THEN** the system SHALL generate a fluent summary honoring length constraints

#### Scenario: Configurable chunking and merge
- **WHEN** chunk length and overlap are configured
- **THEN** the system SHALL apply them and merge results deterministically

#### Scenario: Offline mode
- **WHEN** offline mode is enabled via `.env`
- **THEN** the system SHALL avoid external calls and degrade gracefully

