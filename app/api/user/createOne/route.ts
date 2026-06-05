import myRes from "@/app/utils/myRes";
import { prisma } from "@/app/utils/prisma";

export async function POST(req: Request) {
    try {
        const { username, ig, properties, isFinished } = await req.json();

        const result = await prisma.user.create({
            data: {
                ig,
                username,
                properties,
                isFinished
            }
        })

        if (!result) {
            return myRes(400, false, 'Add Unsuccessfull');
        }

        return myRes(200, true, "Add users successfully", result);
    } catch (error: any) {
        console.log('Cannot Get Users with this error:', error);

        return myRes(500, false, 'Error API', error);
    }
}