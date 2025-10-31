'use client';

import { addTodoAction } from '@/lib/todo/actions';
import { cn } from '@/lib/utils';
import { useActionState } from 'react';
import { Button } from '../ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '../ui/card';
import { Field, FieldGroup, FieldLabel } from '../ui/field';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';

export default function AddTodoForm({
    className,
    ...props
}: React.ComponentProps<'div'>) {
    const [, action] = useActionState(addTodoAction, undefined);

    return (
        <div className={cn('flex flex-col gap-6', className)} {...props}>
            <Card>
                <CardHeader>
                    <CardTitle>Add a todo</CardTitle>
                    <CardDescription>
                        Enter a title and an optional description
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form action={action}>
                        <FieldGroup>
                            <Field>
                                <FieldLabel htmlFor="title">Title</FieldLabel>
                                <Input
                                    id="title"
                                    name="title"
                                    type="text"
                                    required
                                />
                            </Field>
                            <Field>
                                <FieldLabel htmlFor="description">
                                    Description
                                </FieldLabel>
                                <Textarea
                                    id="description"
                                    name="description"
                                    className="resize-none"
                                />
                            </Field>
                            <Field>
                                <Button type="submit">Add</Button>
                            </Field>
                        </FieldGroup>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
