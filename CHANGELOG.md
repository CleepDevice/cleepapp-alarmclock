# CHANGELOG

## [2.0.0] - 2026-12-14

### Changed

- Add declarative `scripts/postinst.json` (InstallManifest v1)
- Add black/isort pre-commit hooks, `.codacy.yml`, `pyproject.toml`, richer `.gitignore`
- Drop unused `MODULE_LABEL`, `STORAGE_PATH`, and dead audioplayer probe state
- Log parameters RPC failures instead of raising bare `Exception`

### Fixed

- `remove_alarm` `_check_parameters` name field (`alarm_uuid`)
- UI: `toggleAllDays` uses option `value`; volume slider min matches backend (1–100)
- Config RPC handlers skip success toasts when `response.error`
- Move `hrDays` filter next to widget filter; config watch uses `Object.assign`

## [1.2.0] - 2024-01-12

### Fixed
- #1410 error with repeat alarm config field while not exists after update

### Added
- Clock widget is now in app desc file

### Changed
- Migrate to Cleep components

### Removed
- Angular clock widget

## [1.1.0] - 2023-03-13
### Added
- Send unscheduled alarm event

### Changed
- Improve UI (add edit alarm)
- Add options to configure repeat and shuffle playlist

### Fixed
- Fix issue when multiple alarms scheduled for today and tomorrow. Only one was scheduled
- Fix issue during alarm scheduling

## [1.0.0] - 2022-01-15

### Added
- First release
