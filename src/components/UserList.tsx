import { useEffect, useState, type JSX } from "react"

type User = {
    id: string,
    name: string
}

export const UserList = (): JSX.Element => {

    const [users, setUsers] = useState<User[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {

        // usar abort controller
        const controller = new AbortController();

        const fetchUsers = async () => {

            try {
                
                setIsLoading(true);

                const response = await fetch("https://jsonplaceholder.typicode.com/users", {
                    signal: controller.signal
                });

                if (!response.ok) {
                    throw new Error('Error HTTP ' + response.status);
                }

                const data: User[] = await response.json();

                setUsers(data);

            } catch (error) {
                
                if((error as any).name === 'AbortError') return;

                setError((error as Error).message);
            }
            finally {
                setIsLoading(false);
            }

        }

        fetchUsers();

        return () => {
            controller.abort();
        }

    }, []);

    if(isLoading) return (<p>Cargando...</p>);

    if(error) return (<p role="alert">Error: {error}</p>);

    return (
    <ul>
        {
           users.map(
            user => (<li key={user.id}>{user.name}</li>)
           )
        }
    </ul>
    );
}