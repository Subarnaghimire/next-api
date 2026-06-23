import { user } from "../../util/db";

export default async function Page({ params }) {
    const { id } = await params;
    const data = user.find(
        (item) => item.id.toString() === id || item.name.toLowerCase() === id.toLowerCase()
    );

    if (!data) {
        return (
            <div>
                <h1>students detail</h1>
                <h2>User not found</h2>
            </div>
        );
    }

    return (
        <div>
            <h1>students detail</h1>
            <h2>Name : {data.name}</h2>
            <h2>Email : {data.email}</h2>
            <h2>Age : {data.age}</h2>
        </div>
    );
}
