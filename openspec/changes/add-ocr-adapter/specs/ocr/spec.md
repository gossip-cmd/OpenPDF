## ADDED Requirements

### Requirement: OCR Adapter
The system SHALL provide OCR for image-based PDFs with pluggable engines.

#### Scenario: Engine selection
- **WHEN** engine is configured (MinerU2.5 / deepseek-ocr / PaddleOCR-vl)
- **THEN** the adapter SHALL use it with zh/en models

#### Scenario: Output alignment
- **WHEN** OCR output is produced
- **THEN** it SHALL align with text-extraction formats (JSON/text)

