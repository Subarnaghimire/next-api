import { NextResponse } from "next/server";
import { user } from "../../../util/db";

export async function GET(request, { params }){
    const { id } = await params;
    const userData = user.filter((item) => item.id.toString() === id || item.name.toLowerCase() === id.toLowerCase());

    return NextResponse.json(userData[0], {status: 200});
}