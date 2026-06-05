import { prisma } from "@/app/utils/prisma";
import myRes from "@/app/utils/myRes";

export async function GET() {
  try {

    const users = await prisma.user.findMany();

    return myRes(200, true, "All Users", users);

  } catch (error: any) {

    console.log('Cannot Get Users with this error:', error);

    return myRes(500, false, 'Error API', error);
  }
}

function isUserPayloadArray(data: unknown): data is UserPayload[] {
  return (
    Array.isArray(data) &&
    data.every(
      (item) =>
        typeof item === "object" &&
        item !== null &&
        typeof item.username === "string" &&
        typeof item.ig === "string" &&
        typeof item.isFinished === "boolean" &&
        typeof item.properties === "string"
    )
  );
}

export async function POST(req: Request) {
  try {
    const { data } = await req.json();

    if (!isUserPayloadArray(data)) {
      return myRes(400, false, 'Invalid payload', data);
    }

    // create logic
    console.log(data);

    const result = await prisma.user.createMany({
      data
    })

    if (!result) {
      return myRes(400, false, 'Upload Unsuccessfull');
    }
    
    return myRes(200, true, "All Users To Post", result);
  } catch (error: any) {
    console.log('Cannot Get Users with this error:', error);

    return myRes(500, false, 'Error API', error);
  }
}
