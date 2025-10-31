import { TypographyH1 } from '@/components/ui/typography';
import { PropsWithChildren } from 'react';

export default function DashboardLayout(props: PropsWithChildren) {
    return (
        <main className="container mx-auto">
            <TypographyH1>Dashboard</TypographyH1>
            {props.children}
        </main>
    );
}
