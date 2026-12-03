import UserPhoto from "../kit/UserPhoto"

/**
 * A friend's picture, or the first letter of their name on the brand tint.
 * The same circle the app draws at feed size, so a row reads the same on both
 * clients.
 */
export function FriendAvatar({
  name,
  image,
  size = 36,
}: {
  name: string
  image?: string | null
  size?: number
}) {
  return <UserPhoto name={name} image={image} size={size} className="border border-line" />
}
