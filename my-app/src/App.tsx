import { useQuery, QueryClient, QueryClientProvider } from '@tanstack/react-query'

// Create an instance of QueryClient
const queryClient = new QueryClient()

// Fetch function to get data from your mock JSON file
const fetchUsers = async () => {
  const response = await fetch('/mock/userdata.json')
  if (!response.ok) {
    throw new Error('Network response was not ok')
  }
  return response.json() // Returns the JSON data
}

const App = () => {
  // Use the object form for useQuery
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
  })

  if (isLoading) return <div>Loading...</div>
  if (isError) return <div>Error: {error instanceof Error ? error.message : 'Something went wrong'}</div>

  // Safely check if data exists
  const users = data?.users || []

  return (
    <div>
      <h1 className="text-3xl font-bold underline mb-4">Users List</h1>
      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        <ul className="space-y-4">
          {users.map((user: { id: number; name: string; email: string; age: number }) => (
            <li key={user.id} className="p-4 border rounded-md shadow-md">
              <h2 className="text-xl font-semibold">{user.name}</h2>
              <p>Email: {user.email}</p>
              <p>Age: {user.age}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

// Wrap your app with the QueryClientProvider
const AppWithProvider = () => (
  <QueryClientProvider client={queryClient}>
    <App />
  </QueryClientProvider>
)

export default AppWithProvider
