 
'use server'

import { authOptions } from "@/lib/auth"
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth"


export const createRoom = async ({ room, users }: { room: string, users?: string[] }) => {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return { status: 401, message: "Unauthorized" };
    }
    // Ensure createdBy (session.user.id) is included in members
    const allMembers = new Set(users || []);
    allMembers.add(session.user.id); // Add creator to the set to avoid duplication

    const createdRoom = await prisma.room.create({
      data: {
        name: room,
        createdById: session.user.id,
        members: {
          create: Array.from(allMembers).map((userId) => ({
            user: { connect: { id: userId } },
          })),
        },
      },
    });

    return { status: 200, room: createdRoom };
  } catch (error) {
    console.error("Error creating room:", error);
    return { status: 500, message: "Internal Server Error" };
  }
};
 
export const addMemberToRoom = async ({ roomId, userId }: { roomId: string, userId?: string[] }) => {
    try {
        const session = await getServerSession(authOptions);
        if (!session) {
            return { status: 401, message: "Unauthorized" };
        }
        const roomUser = await prisma.room.update({
            where: { id: roomId },
            data: {
                members: {
                    create: userId?.map((userId) => ({
                        user: { connect: { id: userId } }
                    }))
                }
            },
            include: { members: true }
        })
        return { status: 200, roomUser };
    } catch (error) {
        console.error("Error adding member to room:", error);
        return { status: 500, message: "Internal Server Error" };
    }
}
export const getRoomDetails = async (roomId: string) => {
    try {
        const session = await getServerSession(authOptions);
        if (!session) {
            return { status: 401, message: "Unauthorized" };
        }
        const room = await prisma.room.findUnique({
            where: { id: roomId },
            include: {
                members: {
                    select:{
                        id: true,
                        user:{
                            select:{
                                id: true,
                            name: true,
                            image: true,
                            }
                        },
                        }
                    },
                purchases: {
                    select:{
                        id: true,
                        description: true,
                        amount: true,
                      
                    }
                }
                 
            }
        });

        if (!room) {
            return { status: 404, message: "Room not found" };
        }
        return { status: 200, room };
    } catch (error) {
        console.error("Error fetching room details:", error);
        return { status: 500, message: "Internal Server Error" };
    }
}

export const getUserRooms = async () => {
    try {
        const session = await getServerSession(authOptions);
        if (!session) {
            return { status: 401, message: "Unauthorized" };
        }
        const rooms = await prisma.room.findMany({
            where: {
                members: {
                    some: {
                        userId: session.user.id
                    }       
                }
            },
            include: {
                members: {
                    select:{
                        id: true,
                        user:{
                            select:{
                                id: true,
                            name: true,
                            image: true,
                            }
                        },
                        }
                    },
                _count: {
                    select: { members: true, purchases: true }
                }
            }
        });

        return { status: 200, rooms };
    } catch (error) {
        console.error("Error fetching user rooms:", error);
        return { status: 500, message: "Internal Server Error" };
    }
}