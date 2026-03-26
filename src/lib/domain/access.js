export function canApprove (session) {
  return ['owner', 'reviewer'].includes(session?.user?.role)
}

export function canEdit (session) {
  return ['owner', 'editor', 'reviewer'].includes(session?.user?.role)
}
