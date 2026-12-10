// Codes utilisés : unavailable (demande plus disponible), account_not_active, action_not_allowed,
// active_ride_exists, not_found, unknown
export class DriverServiceError extends Error {
  constructor(code, message) {
    super(message)
    this.name = 'DriverServiceError'
    this.code = code
  }
}
