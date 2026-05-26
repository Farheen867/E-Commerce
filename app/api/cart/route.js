import { connectDB } from "../../lib/db";

import Cart from "../../models/Cart";

export async function GET() {
  try {
    await connectDB();

    const cartItems =
      await Cart.find();

    return Response.json(
      cartItems
    );
  } catch (error) {
    console.log(error);

    return Response.json(
      [],

      {
        status: 500,
      }
    );
  }
}

export async function POST(
  request
) {
  try {
    await connectDB();

    const body =
      await request.json();

    const {
      productId,
      title,
      image,
      price,
      quantity,
    } = body;

    const existingProduct =
      await Cart.findOne({
        productId,
      });

    if (existingProduct) {
      existingProduct.quantity +=
        quantity;

      await existingProduct.save();
    } else {
      await Cart.create({
        productId,
        title,
        image,
        price,
        quantity,
      });
    }

    return Response.json({
      success: true,
    });
  } catch (error) {
    console.log(error);

    return Response.json(
      {
        success: false,
      },

      {
        status: 500,
      }
    );
  }
}

export async function DELETE(
  request
) {
  try {
    await connectDB();

    const { productId } =
      await request.json();

    await Cart.deleteOne({
      productId,
    });

    return Response.json({
      success: true,
    });
  } catch (error) {
    console.log(error);

    return Response.json(
      {
        success: false,
      },

      {
        status: 500,
      }
    );
  }
}