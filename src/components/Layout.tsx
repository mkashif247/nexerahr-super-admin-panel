import { useState } from 'react'
import {
    AppShell,
    Text,
    Group,
    Button,
    NavLink,
    Burger,
    Stack,
} from '@mantine/core'
import { useMediaQuery } from '@mantine/hooks'
import { useAuth } from '../hooks/useAuth'
import {
    IconDashboard,
    IconUsers,
    IconWorld,
    IconLogout,
} from '@tabler/icons-react'

interface LayoutProps {
    children: React.ReactNode
}

export default function Layout({ children }: LayoutProps) {
    const [opened, setOpened] = useState(false)
    const { user, logout } = useAuth()
    const isMobile = useMediaQuery('(max-width: 768px)')

    return (
        <AppShell
            navbar={{
                width: 300,
                breakpoint: 'sm',
                collapsed: { mobile: !opened },
            }}
            header={{ height: 70 }}
        >
            <AppShell.Navbar p="md">
                <Stack>
                    <NavLink
                        label="Dashboard"
                        leftSection={<IconDashboard size={16} />}
                        href="/dashboard"
                    />
                    <NavLink
                        label="Users"
                        leftSection={<IconUsers size={16} />}
                        href="/users"
                    />
                    <NavLink
                        label="Countries"
                        leftSection={<IconWorld size={16} />}
                        href="/countries"
                    />
                </Stack>
            </AppShell.Navbar>

            <AppShell.Header p="md">
                <div style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
                    {isMobile && (
                        <Burger
                            opened={opened}
                            onClick={() => setOpened((o) => !o)}
                            size="sm"
                            mr="xl"
                        />
                    )}

                    <Group justify="space-between" style={{ width: '100%' }}>
                        <Text size="xl" fw={700}>
                            Super Admin
                        </Text>
                        <Group>
                            <Text size="sm" c="dimmed">
                                {user?.name}
                            </Text>
                            <Button
                                variant="outline"
                                leftSection={<IconLogout size={16} />}
                                onClick={logout}
                                size="xs"
                            >
                                Logout
                            </Button>
                        </Group>
                    </Group>
                </div>
            </AppShell.Header>

            <AppShell.Main>
                {children}
            </AppShell.Main>
        </AppShell>
    )
}
