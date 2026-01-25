const users = [
    {id: 1, name: "jhon doe" , age: 30 , email: "jhon@example.com", phone: "123-456-7890"},
    {id: 2, name: "jane doe", age: 25, email: "jane@example.com", phone: "987-654-3210"},
    {id: 3, name: "jhon doe", age: 28, email: "jhon.doe@example.com", phone: "555-555-5555"},
] 

export async function getAllUsers() {
    return users;
}

export async function getUserById(id: number) {
    const user = users.find(user => user.id === id);
    return user || null;
}

export async function deleteUserById(id: number) {
    const index = users.findIndex(user => user.id === id);
    if (index !== -1) {
        users.splice(index, 1)[0];
    }
    return null;
}

export async function createUser(name: string, age: number, email: string, phone: string) {
    const newUser = {
        id: users.length + 1,
        name,
        age,
        email,
        phone
    };
    users.push(newUser);
    return newUser;
}

export async function updateUser(id: number, name: string, age: number, email: string, phone: string) {
    const user = users.find(user => user.id === id);
    if (user) {
        user.name = name;
        user.email = email;
        user.age = age;
        user.phone = phone;
    }
    return user;
}

export async function getUserByName(name: string) {
    const user = users.find(user => user.name === name);
    return user || null;
}
