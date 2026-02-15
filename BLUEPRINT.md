# Implementation Plan - Map Service Search App

## Goal Description
Build a frontend application using React to search for automotive services (repair shops, towing, etc.) based on a map center point. The key requirement is a highly configurable filter system and a flexible data adapter layer to decouple the frontend from specific backend implementations.

## Proposed Architecture

### Tech Stack
- **Framework**: React (Vite) + TypeScript
- **Styling**: Vanilla CSS / CSS Modules (Scoped)
- **Map Provider**: Google Maps JavaScript API (via `@vis.gl/react-google-maps`)
- **State Management**: React Context + Hooks (for Filter/Search state)

### Component Architecture
1.  **`MapLayout`**: Main layout container.
    -   **`Sidebar`**: Contains Search controls, Filters, and Result List.
    -   **`MapContainer`**: The map view.

2.  **`FilterSystem`**: A data-driven component.
    -   Input: `FilterConfig` object (defines available checkboxes, ranges, tags).
    -   Output: `SearchCriteria` object.
    -   *Why*: Allows the backend or a configuration file to dictate available filters without code changes.

3.  **`DataAdapter`**: A service layer.
    -   Transforms `SearchCriteria` + `MapCenter` -> `BackendRequestPayload`.
    -   Transforms `BackendResponse` -> `AppInternalModel`.
    -   *Why*: Decouples the UI from the specific API structure.

### Data Flow
1.  User updates Map Center or Filters.
2.  `SearchContext` triggers a search.
3.  `SearchService` formats the request using `DataAdapter`.
4.  Mock/Real API returns data.
5.  Results populate `ResultList` and `MapMarkers`.
6.  User clicks a result:
    -   `DirectionService` calculates route from Center to Result.
    -   UI updates with distance/time.

## Proposed Changes

### [Initialization]
#### [NEW] [Project Scaffolding]
- Initialize Vite project.
- Configure `tsconfig.json`, `.env`.

### [Core Components]
#### [NEW] [components/map/Map.tsx]
- Wrapper for Google Maps.
- Handles center state and marker rendering.

#### [NEW] [components/filters/DynamicFilter.tsx]
- Renders form elements based on a JSON configuration.

#### [NEW] [services/SearchService.ts]
- Handles API communication.
- Implements the Adapter logic.

## Verification Plan

### Automated Tests
- Unit tests for `DataAdapter` logic (ensure filters are correctly transformed).
- Component tests for `DynamicFilter` (ensure config renders correct inputs).

### Manual Verification
- Verify Map loads and centers correctly on user location or default.
- Test "Search" button with various filters active.
- Verify markers appear at correct coordinates.
- Test Route calculation by clicking a marker.
