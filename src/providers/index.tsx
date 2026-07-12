'use client';
import ReactQueyProvider from './react-query-provider';

export default function Providers({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <ReactQueyProvider>{children}</ReactQueyProvider>;
}
