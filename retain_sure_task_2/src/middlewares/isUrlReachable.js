import axios from 'axios';

export async function isReachable(url) {
    try {
        const response = await axios.get(url);
        return response.status === 200;  
    } catch (error) {
        console.log(error);
        return false;  
    }
}