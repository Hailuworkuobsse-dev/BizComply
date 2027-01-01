# BizComply Frontend — Stage 6 Activity Classification Governance

**Branch:** `feat/stage-6-activity-classification-governance`
**Scope:** Define the controlled, versioned activity-classification contract before implementing a business-facing classification picker.

## Implemented

- Added a dedicated catalogue governance design covering classification systems, immutable releases, entries, labels, source provenance, cross-system mappings and publication lifecycle.
- Defined business activity assignment semantics, including exact release pinning, user descriptions, effective dates, primary activity and verification provenance.
- Added proposed API endpoint and DTO guidance to `docs/api-design.md`.
- Added target logical data-model and integrity requirements to `docs/database-design.md`.
- Explicitly separated user-reported activity descriptions from official classification entries.
- Defined that no catalogue code, Ethiopian licensing mapping or ISIC mapping may be seeded without source provenance, usage-rights review and qualified approval.

## Deliberately not implemented

- No official Ethiopian licensing catalogue or ISIC dataset was imported.
- No classification codes, labels, translations, mappings, fees or legal interpretations were fabricated.
- No activity-selection UI was added because the backend catalogue endpoints and authoritative published dataset do not yet exist.
- No AI classification suggestions were added.
- No existing free-form activity values are reinterpreted as official codes.

## Backend prerequisites

The backend must implement the versioned catalogue models, migration, publication workflow, read endpoints, transactional business activity replacement, audit events and authorization rules. Published releases must be immutable and existing business assignments must not be silently remapped.

## Validation and status

This is a documentation and contract-governance stage. It does not demonstrate runtime API behavior or legal correctness. GitHub Actions is the source of truth for repository test, lint, typecheck and build checks. The activity picker remains blocked until the backend contract and approved source catalogue are available.
