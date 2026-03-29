import axios from "axios";

const USER = 'https://jsonplaceholder.typicode.com/users';

const UserData = () => {
    return axios.get(USER)
}

export default UserData;