import Link from "next/link";
import { user } from "../util/db";

export default function Page() {
    const users = user;

    return (
        <div>
            <h1>hello students</h1>

            {
                users.map((item) => (
                    <div key={item.id}>
                        <Link href={`/students/${item.name}`}>
                            {item.name}
                        </Link>
                    </div>
                ))
            }
        </div>
    );
}
