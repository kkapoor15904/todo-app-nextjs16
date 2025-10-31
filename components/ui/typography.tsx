import { cn } from '@/lib/utils';
import React from 'react';

export function TypographyH1({
    className,
    ...props
}: React.ComponentProps<'h1'>) {
    return (
        <h1
            className={cn(
                'scroll-m-20 text-4xl font-extrabold tracking-tight text-balance',
                className
            )}
            {...props}
        >
            {props.children}
        </h1>
    );
}
