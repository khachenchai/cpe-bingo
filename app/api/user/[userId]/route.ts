import { prisma } from "@/app/utils/prisma";
import myRes from "@/app/utils/myRes";

export async function GET(req: Request, { params }: { params: Promise<{ userId: string }> }) {
    try {
        const checkUser = await prisma.user.findUnique({
            where: {
                id: +(await params).userId
            }
        });

        if (!checkUser) return myRes(404, false, 'User not found');

        return myRes(200, true, "User updated successfully", checkUser);

    } catch (error: any) {

        console.log('Cannot Get Users with this error:', error);

        return myRes(500, false, 'Error API', error);
    }
}

export async function PUT(req: Request, { params }: { params: Promise<{ userId: string }> }) {
    try {
        const { username, ig, properties, isFinished } = await req.json();

        const checkUser = await prisma.user.findUnique({
            where: {
                id: +(await params).userId
            }
        });

        if (!checkUser) return myRes(404, false, 'User not found');

        const updatedUser = await prisma.user.update({
            where: {
                id: parseInt((await params).userId)
            },
            data: {
                username,
                ig,
                properties,
                isFinished
            }
        })

        if (!updatedUser) return myRes(400, false, 'User updated unsuccess');

        return myRes(200, true, "User updated successfully", updatedUser);

    } catch (error: any) {

        console.log('Cannot Get Users with this error:', error);

        return myRes(500, false, 'Error API', error);
    }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ userId: string }> }) {
    try {
        const checkUser = await prisma.user.findUnique({
            where: {
                id: +(await params).userId
            }
        });

        if (!checkUser) return myRes(404, false, 'User not found');

        const deletedUser = await prisma.user.delete({
            where: {
                id: +(await params).userId
            }
        })

        if (!deletedUser) return myRes(400, false, 'User deleted unsuccessfully');

        return myRes(200, true, "User deleted successfully", deletedUser);

    } catch (error: any) {

        console.log('Cannot Get Users with this error:', error);

        return myRes(500, false, 'Error API', error);
    }
}