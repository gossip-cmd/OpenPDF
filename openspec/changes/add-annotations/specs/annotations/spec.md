## ADDED Requirements

### Requirement: Annotations Basics
The system SHALL support highlights, underlines, rectangles, freehand ink, sticky notes, and bookmarks.

#### Scenario: Create and edit annotations
- **WHEN** a user creates or edits a supported annotation type
- **THEN** the change SHALL be persisted to sidecar JSON storage

#### Scenario: Export annotations into PDF objects
- **WHEN** the user exports the document with annotations
- **THEN** annotations SHALL be written into PDF internal objects into a new file (original preserved)

#### Scenario: Multi-user collaboration
- **WHEN** multiple users annotate the same document
- **THEN** the system SHALL support real-time or near real-time sync and conflict handling

#### Scenario: Versioning
- **WHEN** annotations are updated over time
- **THEN** users SHALL be able to view history and restore previous versions

