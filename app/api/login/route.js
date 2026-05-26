import { connectDB } from "../../lib/db";
import User from "../../models/User";

export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();

    const { email, password } =
      body;

    const user = await User.findOne({
      email,
    });

    if (!user) {
      return Response.json(
        {
          message:
            "User not found",
        },
        { status: 404 }
      );
    }

    if (user.password !== password) {
      return Response.json(
        {
          message:
            "Invalid password",
        },
        { status: 401 }
      );
    }

    return Response.json(
      {
        message:
          "Login successful",
        user,
      },
      { status: 200 }
    );
  } catch (error) {
    console.log(error);

    return Response.json(
      {
        message:
          "Login failed",
      },
      { status: 500 }
    );
  }
}