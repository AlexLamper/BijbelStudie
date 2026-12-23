import UserPhoto, { avatarFill } from '../kit/UserPhoto';

/** A reader in the list: their photo, else two initials ("PH") on their fill. */
export default function RankPhoto({ name, image, size, isMe }: { name: string; image: string | null; size: number; isMe: boolean }) {
  // The reader's own circle is always the brand green.
  const fill = isMe ? '#0F766E' : avatarFill(name);
  if (image) return <UserPhoto name={name} image={image} size={size} fill={fill} />;
  const words = name.split(' ');
  const initials = [words[0], words.length > 1 ? words[words.length - 1] : ''].map((w) => Array.from(w)[0] ?? '').join('');
  return (
    <span
      aria-hidden="true"
      className="bs-ava"
      style={{ width: size, height: size, fontSize: Math.round(size * 0.38), background: fill }}
    >
      {initials.toUpperCase()}
    </span>
  );
}
