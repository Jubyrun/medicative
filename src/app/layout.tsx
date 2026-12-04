import type { Metadata } from 'next';
import '../styles/app.css';

export const metadata: Metadata = {
    title: 'Medicative | Bangladesh Care Network',
    description: 'Find participating hospitals, specialists, labs, blood banks, ambulances, beds, and hospital pharmacy services across Bangladesh.',
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
