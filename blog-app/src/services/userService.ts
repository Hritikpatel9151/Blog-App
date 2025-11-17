import axios from "axios";

export const registerUser = async (user:{name: string, email: string, password: string}) => {
    try {
        const response = await axios.post("/api/users/register", {
            name: user.name,
            email: user.email,
            password: user.password
        });
        console.log("User registered:", response.data);
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const login = async (user:{email: string, password: string}) => {
    try{

        const response = await axios.post('/api/users/login',{
            email:user.email,
            password:user.password
          
        });
        console.log("User logged in:",response.data);
        return response.data;

    }catch(error){
        throw error;
    }
}