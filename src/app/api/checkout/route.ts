import { NextResponse } from 'next/server';
import Stripe from 'stripe';

type CheckoutItem = {
  title: string;
  price: number;
  image_urls?: string[];
  cartQuantity?: number;
};

export async function POST(request: Request) {
  try {
    const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
    if (!stripeSecretKey) {
      return NextResponse.json(
        { error: 'Stripe checkout is not configured for this store.' },
        { status: 501 }
      );
    }

    const stripe = new Stripe(stripeSecretKey);
    const { items } = (await request.json()) as { items?: CheckoutItem[] };

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: 'Checkout requires at least one item.' }, { status: 400 });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: items.map((item) => ({
        price_data: {
          currency: 'pkr',
          product_data: {
            name: item.title,
            images: item.image_urls || [],
          },
          unit_amount: Math.round(item.price * 100),
        },
        quantity: item.cartQuantity || 1,
      })),
      mode: 'payment',
      success_url: `${request.headers.get('origin')}/checkout/success`,
      cancel_url: `${request.headers.get('origin')}/cart`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Stripe checkout failed.';
    console.error('Stripe error:', message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
