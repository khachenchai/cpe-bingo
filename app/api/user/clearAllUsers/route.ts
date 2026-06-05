import myRes from "@/app/utils/myRes";
import { prisma } from "@/app/utils/prisma";

export async function DELETE() {
    try {
        const deleteUsers = await prisma.user.deleteMany();

        if (!deleteUsers) return myRes(400, false, "Cannot delete all students");

        return myRes(200, true, "Delete all students successfully");
    } catch (error: any) {
        console.error(error);
        return myRes(500, false, "Internal Server Error", { error: error.message });
    }
}
