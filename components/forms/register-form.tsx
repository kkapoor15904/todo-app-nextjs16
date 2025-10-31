'use client';

import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { registerAction } from '@/lib/auth/actions';
import { registerSchema } from '@/lib/form-schemas';
import { cn, FormState } from '@/lib/utils';
import Link from 'next/link';
import { useActionState, useState } from 'react';

const formState: FormState<typeof registerSchema> = {
    fieldData: { handle: '', password: '', name: '' },
    errors: null,
};

export function RegisterForm({
    className,
    ...props
}: React.ComponentProps<'div'>) {
    const [state, action, pending] = useActionState(registerAction, formState);
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    return (
        <div className={cn('flex flex-col gap-6', className)} {...props}>
            <Card>
                <CardHeader>
                    <CardTitle>Create your account</CardTitle>
                    <CardDescription>
                        Enter your name, username, and password below to create
                        a new account
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form action={action}>
                        <FieldGroup>
                            <Field>
                                <FieldLabel htmlFor="name">
                                    Full name
                                </FieldLabel>
                                <Input
                                    id="name"
                                    name="name"
                                    type="text"
                                    required
                                />
                            </Field>
                            <Field>
                                <FieldLabel htmlFor="username">
                                    Username
                                </FieldLabel>
                                <Input
                                    id="username"
                                    name="handle"
                                    type="text"
                                    required
                                />
                            </Field>
                            <div className="flex items-center gap-1">
                                <Field>
                                    <FieldLabel htmlFor="password">
                                        Password
                                    </FieldLabel>
                                    <Input
                                        id="password"
                                        name="password"
                                        type="password"
                                        required
                                        onChange={(e) =>
                                            setPassword(e.target.value)
                                        }
                                        value={password}
                                    />
                                </Field>
                                <Field>
                                    <FieldLabel htmlFor="confirmPassword">
                                        Confirm password
                                    </FieldLabel>
                                    <Input
                                        id="confirmPassword"
                                        type="password"
                                        required
                                        onChange={(e) =>
                                            setConfirmPassword(e.target.value)
                                        }
                                        value={confirmPassword}
                                        minLength={10}
                                    />
                                </Field>
                            </div>
                            <Field>
                                <Button
                                    type="submit"
                                    disabled={
                                        password !== confirmPassword ||
                                        password === '' ||
                                        pending
                                    }
                                >
                                    {pending ? 'Loading...' : 'Register'}
                                </Button>
                                <FieldDescription className="text-center">
                                    Already have an account?{' '}
                                    <Link href="/login">Login</Link>
                                </FieldDescription>
                            </Field>
                        </FieldGroup>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
