# Fine-Print Guard

A Chrome extension that points out auto-renewals, hidden fees, and hard-to-cancel terms on the page you are viewing.

Built with AI assistance.

## What it finds

- Subscriptions that renew automatically
- Free trials that turn into paid plans
- Extra fees
- No-refund and hard-to-cancel terms
- Prices that can change later

## How it works

Click the extension and it reads the text on the current tab, splits it into sentences, and checks each one against a set of patterns in `detector.js`. Everything runs in your browser. Nothing is saved or sent anywhere.

## Install

1. Download this repo (**Code > Download ZIP**) and unzip it
2. Open `chrome://extensions` and turn on **Developer mode**
3. Click **Load unpacked** and choose the folder
4. Open a checkout or terms page and click the extension

## Run the tests

Needs Node.js 18 or newer.

```bash
node --test
```

## Limits

- It matches common English wording, so it can miss terms or flag harmless ones
- It can't read text inside images or embedded frames
- It is not legal advice

## Next steps

- Highlight each match on the page
- Test on more real checkout pages
- Try an AI model for wording the patterns miss
