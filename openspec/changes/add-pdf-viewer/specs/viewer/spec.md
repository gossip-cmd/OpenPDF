## ADDED Requirements

### Requirement: Web PDF Viewer
The system SHALL provide a web-based PDF viewer with core reading features.

#### Scenario: Continuous scrolling
- **WHEN** the user opens a multi-page PDF
- **THEN** pages SHALL render with continuous scrolling and lazy loading

#### Scenario: Thumbnails panel
- **WHEN** the user opens the thumbnails panel
- **THEN** the viewer SHALL show page thumbnails and support quick navigation

#### Scenario: Text search with highlights
- **WHEN** the user searches for a keyword
- **THEN** all matches SHALL be highlighted and navigation between hits is supported

#### Scenario: Dark theme
- **WHEN** the user enables dark theme
- **THEN** the viewer SHALL render UI with dark theme (content unaffected)

#### Scenario: Large file performance
- **WHEN** opening large PDFs up to configured size (default 200MB)
- **THEN** the viewer SHALL remain responsive with incremental rendering

