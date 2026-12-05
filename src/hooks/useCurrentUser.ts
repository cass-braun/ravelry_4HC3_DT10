export type AccountType = 'standard' | 'creator'

export type CurrentUser = {
  id: string
  name: string
  accountType: AccountType
}

// Mocked until real auth exists. Switch accountType to 'standard' to test the non-creator UI.
const mockUser: CurrentUser = {
  id: 'mock-user',
  name: 'Mock User',
  accountType: 'creator',
}

export function useCurrentUser(): CurrentUser {
  return mockUser
}
