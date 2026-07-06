import './globals.css';

export const metadata = {
    title: 'Vonk — We make advertising with a spark',
    description: 'Vonk is a creative advertising agency specialising in brand strategy, social media, video production, and activations.',
    icons: {
        icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='22' fill='%231a1a1a'/%3E%3Ctext x='50' y='70' font-size='58' font-family='Georgia, serif' font-weight='700' fill='%23e8763f' text-anchor='middle'%3EV%3C/text%3E%3C/svg%3E",
    },
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
