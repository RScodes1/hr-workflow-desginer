import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { WorkflowProvider } from '@/lib/context/WorkflowContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'HR Workflow Designer',
  description: 'Design and test HR workflows visually',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <WorkflowProvider>{children}</WorkflowProvider>
      </body>
    </html>
  );
}
