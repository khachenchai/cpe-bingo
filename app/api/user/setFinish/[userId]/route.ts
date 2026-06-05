import myRes from "@/app/utils/myRes";
import { prisma } from "@/app/utils/prisma";

export async function PUT(req: Request, { params }: { params: Promise<{ userId: string }> }) {
    try {
        const checkUser = await prisma.user.findUnique({
            where: {
                id: +(await params).userId
            }
        });

        if (!checkUser) return myRes(404, false, 'User not found');

        const updatedUser = await prisma.user.update({
            where: {
                id: +(await params).userId
            },
            data: {
                isFinished: true
            }
        })

        if (!updatedUser) return myRes(400, false, 'User updated unsuccess');

        return myRes(200, true, "User updated successfully", updatedUser);

    } catch (error: any) {

        console.log('Cannot Get Users with this error:', error);

        return myRes(500, false, 'Error API', error);
    }
}