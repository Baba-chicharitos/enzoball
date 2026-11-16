export default class DomainError extends Error {
  constructor(
    message: string,
    public status = 422
  ) {
    super(message)
  }
}
