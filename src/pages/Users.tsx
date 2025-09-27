import { useState, useEffect } from 'react'
import {
    Container,
    Table,
    Button,
    Group,
    Text,
    Title,
    Badge,
    ActionIcon,
    Modal,
    Stack,
    LoadingOverlay,
    Alert,
} from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { IconCheck, IconX, IconEye } from '@tabler/icons-react'

interface User {
    id: string
    firstName: string
    lastName: string
    email: string
    approvalStatus: 'pending' | 'approved' | 'rejected'
    createdAt: string
    workspaces: Array<{
        companyName: string
    }>
}

export default function Users() {
    const [users, setUsers] = useState<User[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [selectedUser, setSelectedUser] = useState<User | null>(null)
    const [opened, { open, close }] = useDisclosure(false)

    useEffect(() => {
        fetchUsers()
    }, [])

    const fetchUsers = async () => {
        try {
            const token = localStorage.getItem('superAdminToken')
            const response = await fetch(`${import.meta.env.VITE_API_URL}/super-admin/users/pending`, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                },
            })

            if (response.ok) {
                const data = await response.json()
                setUsers(data)
            }
        } catch (error) {
            console.error('Failed to fetch users:', error)
        } finally {
            setIsLoading(false)
        }
    }

    const handleApprove = async (userId: string) => {
        try {
            const token = localStorage.getItem('superAdminToken')
            const response = await fetch(`${import.meta.env.VITE_API_URL}/super-admin/users/${userId}/approve`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${token}`,
                },
            })

            if (response.ok) {
                setUsers(users.filter(user => user.id !== userId))
            }
        } catch (error) {
            console.error('Failed to approve user:', error)
        }
    }

    const handleReject = async (userId: string) => {
        try {
            const token = localStorage.getItem('superAdminToken')
            const response = await fetch(`${import.meta.env.VITE_API_URL}/super-admin/users/${userId}/reject`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${token}`,
                },
            })

            if (response.ok) {
                setUsers(users.filter(user => user.id !== userId))
            }
        } catch (error) {
            console.error('Failed to reject user:', error)
        }
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'pending': return 'yellow'
            case 'approved': return 'green'
            case 'rejected': return 'red'
            default: return 'gray'
        }
    }

    const rows = users.map((user) => (
        <tr key={user.id}>
            <td>{user.firstName} {user.lastName}</td>
            <td>{user.email}</td>
            <td>
                <Badge color={getStatusColor(user.approvalStatus)}>
                    {user.approvalStatus}
                </Badge>
            </td>
            <td>{user.workspaces[0]?.companyName || 'N/A'}</td>
            <td>{new Date(user.createdAt).toLocaleDateString()}</td>
            <td>
                <Group spacing="xs">
                    <ActionIcon
                        color="blue"
                        variant="light"
                        onClick={() => {
                            setSelectedUser(user)
                            open()
                        }}
                    >
                        <IconEye size={16} />
                    </ActionIcon>
                    <ActionIcon
                        color="green"
                        variant="light"
                        onClick={() => handleApprove(user.id)}
                    >
                        <IconCheck size={16} />
                    </ActionIcon>
                    <ActionIcon
                        color="red"
                        variant="light"
                        onClick={() => handleReject(user.id)}
                    >
                        <IconX size={16} />
                    </ActionIcon>
                </Group>
            </td>
        </tr>
    ))

    return (
        <Container size="lg" py="xl">
            <Group justify="space-between" mb="xl">
                <Title order={1}>Pending Users</Title>
                <Text c="dimmed">
                    {users.length} pending approval
                </Text>
            </Group>

            {users.length === 0 ? (
                <Alert color="blue">
                    No pending users at the moment.
                </Alert>
            ) : (
                <Table striped highlightOnHover>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Status</th>
                            <th>Company</th>
                            <th>Registered</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>{rows}</tbody>
                </Table>
            )}

            <Modal opened={opened} onClose={close} title="User Details">
                {selectedUser && (
                    <Stack>
                        <Text><strong>Name:</strong> {selectedUser.firstName} {selectedUser.lastName}</Text>
                        <Text><strong>Email:</strong> {selectedUser.email}</Text>
                        <Text><strong>Status:</strong> {selectedUser.approvalStatus}</Text>
                        <Text><strong>Company:</strong> {selectedUser.workspaces[0]?.companyName || 'N/A'}</Text>
                        <Text><strong>Registered:</strong> {new Date(selectedUser.createdAt).toLocaleString()}</Text>
                    </Stack>
                )}
            </Modal>
        </Container>
    )
}
