# EMIQ website QA

## Scope and results

The local review covered the compiled React website in Chrome, the development proxy to the ML service, and the repository’s Python unit and integration suites.

| Area | Check | Result |
| --- | --- | --- |
| Build | TypeScript, Vite production bundle, and frontend ESLint | Passed. The build reported an outdated Browserslist dataset. |
| Public navigation | Home, comparison, pricing, trust, login, registration, and the unknown-page route | All rendered. |
| Protected navigation | Each of the three demo logins, 16 dashboard routes, logout, and an anonymous visit to a protected URL | Passed the rendering and navigation smoke checks. No uncaught page exceptions were observed. |
| Account forms | Rejected login, registration password mismatch, and successful registration response | Passed with controlled API responses. Successful registration opened the dashboard for the returned role. |
| Responsive layout | 390-pixel viewport | The homepage fit the viewport. A city admin could open the mobile navigation and select Ward Details. |
| Ward analytics | Select Anna Nagar, observe two actual refreshes, inject a service outage, and restore connectivity | Selection persisted. The page displayed the outage and recovered automatically. |
| Local data service | Request the city snapshot directly and through the frontend proxy | Both returned HTTP 200 with six simulated wards. |
| Existing Python suites | Unit and integration tests | 53 passed. The suites include mocks. |

## Changes from this review

- Account forms now submit credentials to the account service and validate the returned session. Quick demo access remains available through separate buttons. Public signup offers generator and industry roles. The registration endpoint rejects requests for a city admin account.
- Ward polling now waits for the previous request to finish and cancels requests when the page unmounts. The page distinguishes initial loading, an empty result, and an outage.
- On small screens, the dashboard menu starts closed, opens over the content, and closes after navigation. Icon-only links have accessible names.

## Remaining verification

The local environment had no configured PostgreSQL account database or running account service. Real account creation, password verification, and session expiry still require a database-backed integration run. A deployed frontend needs a same-origin `/api/v1/auth` route or `VITE_AUTH_API_URL` set at build time. The ML simulation worked without PostgreSQL. Historical database readings, physical USB/MQTT devices, external notifications, and Safari and Firefox behavior were outside the verified coverage.
