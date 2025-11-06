## ADDED Requirements

### Requirement: Translation Adapter
The system SHALL translate text between English and Chinese via pluggable adapters.

#### Scenario: Basic translation
- **WHEN** `--to` is `zh` or `en`
- **THEN** the system SHALL translate input preserving basic formatting

#### Scenario: Config via .env
- **WHEN** concurrency/timeout/retry are configured
- **THEN** the adapter SHALL respect these limits

#### Scenario: Offline mode
- **WHEN** offline mode is enabled
- **THEN** the system SHALL avoid remote calls and provide a fallback or error

