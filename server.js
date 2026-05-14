const express = require('express');
const cors = require('cors');
const Stripe = require('stripe');

const app = express();

app.use(cors());
app.use(express.json());

const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
app.post('/create-checkout-session', async (req, res) => {

  try {

    const { title, price } = req.body;

    const session = await stripe.checkout.sessions.create({

      payment_method_types: ['card', 'blik'],

      line_items: [
        {
          price_data: {
            currency: 'pln',
            product_data: {
              name: title,
            },
            unit_amount: price * 100,
          },
          quantity: 1,
        },
      ],

      mode: 'payment',

      success_url: 'https://example.com/success',

      cancel_url: 'https://example.com/cancel',

    });

    res.json({
      url: session.url,
    });

  } catch (err) {

    res.status(500).json({
      error: err.message,
    });

  }

});

app.listen(3000, () => {
  console.log('Stripe backend działa 😄');
});