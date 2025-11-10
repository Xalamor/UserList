import type { User } from "../types/user.types";
import '../styles/UserCard.css'

interface UserCardProps { 
    user: User;
}

const UserCard: React.FC<UserCardProps> = ({user}) => {
    return(
        <div className="UserCard">
            <h1>Пользователь с id: {user.id}</h1>
            <p><strong>Имя: </strong> {user.name}</p>
            <p><strong>Фамилия: </strong> {user.surname}</p>
            <p><strong>Отчество: </strong> {user.patronymic}</p>
            <p><strong>Телефон: </strong> {user.phone}</p>
            <p><strong>Email: </strong> {user.email}</p>
        </div>
    )
}

export default UserCard;