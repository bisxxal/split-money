 'use server'
import { authOptions } from "@/lib/auth"
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth"

export const createPurches = async ( formData: FormData) => {
    try {
        const session = await getServerSession(authOptions);
    if (!session) {
      return { status: 401, message: "Unauthorized" };
    }

    const title = formData.get('title') as string;
    const amount = parseFloat(formData.get('amount') as string);
    const roomId = formData.get('roomId') as string;

    console.log(title, amount, roomId);
    if (!title || !amount || !roomId) {
        return { status: 400, message: "All fields are required" };
    }
    const createdRoom = await prisma.purchase.create({
        data: {
            description: title,
            amount: amount,
            paidById: session.user.id,
            roomId: roomId
        },
        include: {
            paidBy: true,
            room: true,
            splits: true
        }
    });
    return { status: 200, room: createdRoom };


    } catch (error) {
        console.error("Error creating room:", error);
    return { status: 500, message: "Internal Server Error" };
    }
}