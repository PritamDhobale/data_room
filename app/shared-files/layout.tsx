import { redirect } from 'next/navigation';

export default function SharedFilesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
