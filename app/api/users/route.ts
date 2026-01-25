import { createUser, getAllUsers } from "@/app/data/users/users";
// controller    

export async function GET(request: Request) {
    const users = await getAllUsers();
    return new Response(JSON.stringify(users), {
        headers: { "Content-Type": "application/json" },
    });
}

export async function POST(request: Request) {
    const { name, age, email, phone } = await request.json();
    const newUser = createUser(name, age, email, phone);
    return new Response(JSON.stringify(newUser), {
        headers: { "Content-Type": "application/json" },
    });
}