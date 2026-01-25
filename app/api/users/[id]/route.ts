import { deleteUserById, getUserById, updateUser } from "@/app/data/users/users";
// controller
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const user = await getUserById(+id);
    return new Response(JSON.stringify(user), {
        headers: { "Content-Type": "application/json" },
    });
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    console.log(id)
    await deleteUserById(+id);
    return new Response("User deleted", { status: 200 });
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const { name, age, email, phone } = await request.json();
    const user = await updateUser(+id, name, age, email, phone);
    return new Response(JSON.stringify(user), {
        headers: { "Content-Type": "application/json" },
    });
}
