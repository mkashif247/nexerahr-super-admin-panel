import { useState, useEffect } from 'react'
import {
    Container,
    Grid,
    Paper,
    Text,
    Title,
    Group,
    Stat,
    Badge,
    Stack,
    LoadingOverlay,
} from '@mantine/core'
import {
    IconUsers,
    IconClock,
    IconBuilding,
    IconWorld,
} from '@tabler/icons-react'

interface Stats {
    totalUsers: number
    pendingUsers: number
    totalCompanies: number
    restrictedCountries: number
}

export default function Dashboard() {
    const [stats, setStats] = useState<Stats | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        fetchStats()
    }, [])

    const fetchStats = async () => {
        try {
            const token = localStorage.getItem('superAdminToken')
            const response = await fetch(`${import.meta.env.VITE_API_URL}/super-admin/stats`, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                },
            })

            if (response.ok) {
                const data = await response.json()
                setStats(data)
            }
        } catch (error) {
            console.error('Failed to fetch stats:', error)
        } finally {
            setIsLoading(false)
        }
    }

    if (isLoading) {
        return (
            <Container size="lg" py="xl">
                <LoadingOverlay visible />
            </Container>
        )
    }

    return (
        <Container size="lg" py="xl">
            <Title order={1} mb="xl">
                Dashboard
            </Title>

            <Grid>
                <Grid.Col span={12} sm={6} md={3}>
                    <Paper p="md" withBorder>
                        <Group justify="space-between">
                            <div>
                                <Text c="dimmed" size="sm" fw={500}>
                                    Total Users
                                </Text>
                                <Text size="xl" fw={700}>
                                    {stats?.totalUsers || 0}
                                </Text>
                            </div>
                            <IconUsers size={32} color="blue" />
                        </Group>
                    </Paper>
                </Grid.Col>

                <Grid.Col span={12} sm={6} md={3}>
                    <Paper p="md" withBorder>
                        <Group justify="space-between">
                            <div>
                                <Text c="dimmed" size="sm" fw={500}>
                                    Pending Approval
                                </Text>
                                <Text size="xl" fw={700}>
                                    {stats?.pendingUsers || 0}
                                </Text>
                            </div>
                            <IconClock size={32} color="orange" />
                        </Group>
                    </Paper>
                </Grid.Col>

                <Grid.Col span={12} sm={6} md={3}>
                    <Paper p="md" withBorder>
                        <Group justify="space-between">
                            <div>
                                <Text c="dimmed" size="sm" fw={500}>
                                    Companies
                                </Text>
                                <Text size="xl" fw={700}>
                                    {stats?.totalCompanies || 0}
                                </Text>
                            </div>
                            <IconBuilding size={32} color="green" />
                        </Group>
                    </Paper>
                </Grid.Col>

                <Grid.Col span={12} sm={6} md={3}>
                    <Paper p="md" withBorder>
                        <Group justify="space-between">
                            <div>
                                <Text c="dimmed" size="sm" fw={500}>
                                    Restricted Countries
                                </Text>
                                <Text size="xl" fw={700}>
                                    {stats?.restrictedCountries || 0}
                                </Text>
                            </div>
                            <IconWorld size={32} color="red" />
                        </Group>
                    </Paper>
                </Grid.Col>
            </Grid>

            <Paper p="md" withBorder mt="xl">
                <Title order={3} mb="md">
                    Quick Actions
                </Title>
                <Stack>
                    <Text>
                        • Review pending user registrations
                    </Text>
                    <Text>
                        • Manage country restrictions
                    </Text>
                    <Text>
                        • Monitor system statistics
                    </Text>
                </Stack>
            </Paper>
        </Container>
    )
}
