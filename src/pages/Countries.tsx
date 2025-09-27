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
    TextInput,
    Switch,
    LoadingOverlay,
    Alert,
} from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { useForm } from '@mantine/form'
import { IconPlus, IconEdit, IconTrash, IconToggle } from '@tabler/icons-react'

interface Country {
    id: string
    country: string
    isActive: boolean
    createdAt: string
}

const countryOptions = [
    { value: 'US', label: 'United States' },
    { value: 'CA', label: 'Canada' },
    { value: 'GB', label: 'United Kingdom' },
    { value: 'AU', label: 'Australia' },
    { value: 'DE', label: 'Germany' },
    { value: 'FR', label: 'France' },
    { value: 'IT', label: 'Italy' },
    { value: 'ES', label: 'Spain' },
    { value: 'NL', label: 'Netherlands' },
    { value: 'SE', label: 'Sweden' },
    { value: 'NO', label: 'Norway' },
    { value: 'DK', label: 'Denmark' },
    { value: 'FI', label: 'Finland' },
    { value: 'CH', label: 'Switzerland' },
    { value: 'AT', label: 'Austria' },
    { value: 'BE', label: 'Belgium' },
    { value: 'IE', label: 'Ireland' },
    { value: 'PT', label: 'Portugal' },
    { value: 'GR', label: 'Greece' },
    { value: 'PL', label: 'Poland' },
    { value: 'CZ', label: 'Czech Republic' },
    { value: 'HU', label: 'Hungary' },
    { value: 'SK', label: 'Slovakia' },
    { value: 'SI', label: 'Slovenia' },
    { value: 'HR', label: 'Croatia' },
    { value: 'BG', label: 'Bulgaria' },
    { value: 'RO', label: 'Romania' },
    { value: 'LT', label: 'Lithuania' },
    { value: 'LV', label: 'Latvia' },
    { value: 'EE', label: 'Estonia' },
    { value: 'CY', label: 'Cyprus' },
    { value: 'MT', label: 'Malta' },
    { value: 'LU', label: 'Luxembourg' },
]

export default function Countries() {
    const [countries, setCountries] = useState<Country[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [opened, { open, close }] = useDisclosure(false)
    const [selectedCountry, setSelectedCountry] = useState<Country | null>(null)

    const form = useForm({
        initialValues: {
            country: '',
        },
        validate: {
            country: (value) => (value.length < 2 ? 'Please select a country' : null),
        },
    })

    useEffect(() => {
        fetchCountries()
    }, [])

    const fetchCountries = async () => {
        try {
            const token = localStorage.getItem('superAdminToken')
            const response = await fetch(`${import.meta.env.VITE_API_URL}/super-admin/countries`, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                },
            })

            if (response.ok) {
                const data = await response.json()
                setCountries(data)
            }
        } catch (error) {
            console.error('Failed to fetch countries:', error)
        } finally {
            setIsLoading(false)
        }
    }

    const handleAddCountry = async (values: typeof form.values) => {
        try {
            const token = localStorage.getItem('superAdminToken')
            const response = await fetch(`${import.meta.env.VITE_API_URL}/super-admin/countries`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(values),
            })

            if (response.ok) {
                fetchCountries()
                form.reset()
                close()
            }
        } catch (error) {
            console.error('Failed to add country:', error)
        }
    }

    const handleToggleCountry = async (countryId: string) => {
        try {
            const token = localStorage.getItem('superAdminToken')
            const response = await fetch(`${import.meta.env.VITE_API_URL}/super-admin/countries/${countryId}/toggle`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${token}`,
                },
            })

            if (response.ok) {
                fetchCountries()
            }
        } catch (error) {
            console.error('Failed to toggle country:', error)
        }
    }

    const handleDeleteCountry = async (countryId: string) => {
        if (!confirm('Are you sure you want to delete this country restriction?')) {
            return
        }

        try {
            const token = localStorage.getItem('superAdminToken')
            const response = await fetch(`${import.meta.env.VITE_API_URL}/super-admin/countries/${countryId}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`,
                },
            })

            if (response.ok) {
                fetchCountries()
            }
        } catch (error) {
            console.error('Failed to delete country:', error)
        }
    }

    const getCountryLabel = (countryCode: string) => {
        const country = countryOptions.find(c => c.value === countryCode)
        return country ? country.label : countryCode
    }

    const rows = countries.map((country) => (
        <tr key={country.id}>
            <td>{getCountryLabel(country.country)}</td>
            <td>
                <Badge color={country.isActive ? 'red' : 'gray'}>
                    {country.isActive ? 'Restricted' : 'Allowed'}
                </Badge>
            </td>
            <td>{new Date(country.createdAt).toLocaleDateString()}</td>
            <td>
                <Group spacing="xs">
                    <ActionIcon
                        color="blue"
                        variant="light"
                        onClick={() => handleToggleCountry(country.id)}
                    >
                        <IconToggle size={16} />
                    </ActionIcon>
                    <ActionIcon
                        color="red"
                        variant="light"
                        onClick={() => handleDeleteCountry(country.id)}
                    >
                        <IconTrash size={16} />
                    </ActionIcon>
                </Group>
            </td>
        </tr>
    ))

    return (
        <Container size="lg" py="xl">
            <Group justify="space-between" mb="xl">
                <Title order={1}>Country Restrictions</Title>
                <Button leftSection={<IconPlus size={16} />} onClick={open}>
                    Add Country
                </Button>
            </Group>

            <Table striped highlightOnHover>
                <thead>
                    <tr>
                        <th>Country</th>
                        <th>Status</th>
                        <th>Added</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>{rows}</tbody>
            </Table>

            <Modal opened={opened} onClose={close} title="Add Country Restriction">
                <form onSubmit={form.onSubmit(handleAddCountry)}>
                    <Stack>
                        <TextInput
                            label="Country"
                            placeholder="Select a country"
                            data={countryOptions}
                            searchable
                            {...form.getInputProps('country')}
                        />
                        <Group justify="flex-end">
                            <Button variant="outline" onClick={close}>
                                Cancel
                            </Button>
                            <Button type="submit">
                                Add Country
                            </Button>
                        </Group>
                    </Stack>
                </form>
            </Modal>
        </Container>
    )
}
