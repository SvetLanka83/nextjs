import {getAllUsers} from "@/services/api.service";

export const UsersComponent = async () => {
    const users = await getAllUsers();
    console.log(users);
    return (
        <div>
            {
                users.map(user => <div key={user.id}>
                    {user.id} {user.name}
                </div>
                    )
            }
        </div>
    );
};
