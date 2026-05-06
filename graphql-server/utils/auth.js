// graphql-server/utils/auth.js

export function requireAuth(user) {
  if (!user?.id) {
    throw new Error("Not authenticated. Please log in.");
  }
  return user.id;
}
