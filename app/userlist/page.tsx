import NavMenu from "../components/NavMenu";
import UserCard from "../components/UserCard";
import { mockUsers } from "@/public/Users";
import "../styles/UserList.css"

export default function UserList() {
    
    return(
        <div>
            <NavMenu></NavMenu>
            <div className="UserList-container">
                {
                    mockUsers.map((user) => (
                        <UserCard key={user.id} user={user}></UserCard>
                    ))
                }
            </div>
            
        </div>
    )
}