import { useState } from 'react'
import {
    Container,
    Paper,
    TextInput,
    PasswordInput,
    Button,
    Title,
    Text,
    Stack,
    Alert,
} from '@mantine/core'
import { useForm } from '@mantine/form'
import { useAuth } from '../hooks/useAuth'

export default function Login() {
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')
    const { login } = useAuth()

    const form = useForm({
        initialValues: {
            email: '',
            password: '',
        },
        validate: {
            email: (value) => (/^\S+@\S+$/.test(value) ? null : 'Invalid email'),
            password: (value) => (value.length < 6 ? 'Password must be at least 6 characters' : null),
        },
    })

    const handleSubmit = async (values: typeof form.values) => {
        setIsLoading(true)
        setError('')

        const result = await login(values.email, values.password)

        if (!result.success) {
            setError(result.error || 'Login failed')
        }

        setIsLoading(false)
    }

    return (
        <Container size={420} my={40}>
            <Paper radius="md" p="xl" withBorder>
                <Title order={2} align="center" mb="md">
                    Super Admin Login
                </Title>

                <Text color="dimmed" size="sm" align="center" mb="xl">
                    Access the super admin dashboard
                </Text>

                {error && (
                    <Alert color="red" mb="md">
                        {error}
                    </Alert>
                )}

                <form onSubmit={form.onSubmit(handleSubmit)}>
                    <Stack>
                        <TextInput
                            label="Email"
                            placeholder="admin@example.com"
                            {...form.getInputProps('email')}
                        />

                        <PasswordInput
                            label="Password"
                            placeholder="Your password"
                            {...form.getInputProps('password')}
                        />

                        <Button
                            type="submit"
                            fullWidth
                            loading={isLoading}
                            disabled={!form.isValid()}
                        >
                            Login
                        </Button>
                    </Stack>
                </form>
            </Paper>
        </Container>
    )
}
