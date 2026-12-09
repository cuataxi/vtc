// Codes utilisés : unavailable (demande plus disponible), forbidden (action refusée), unknown
export class DriverServiceError extends Error {
  constructor(code, message) {
    super(message)
    this.name = 'DriverServiceError'
    this.code = code
  }
}
