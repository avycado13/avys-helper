import { App } from "@slack/bolt";

if (
	!process.env.SLACK_BOT_TOKEN ||
	!process.env.SLACK_APP_TOKEN ||
	!process.env.CHANNEL_ID
) {
	console.log("NO SLACK TOKENS");
	process.exit(1);
}

const app = new App({
	token: process.env.SLACK_BOT_TOKEN,
	// signingSecret: process.env.SLACK_SIGNING_SECRET!,
	socketMode: true,
	appToken: process.env.SLACK_APP_TOKEN,
});

app.event("member_joined_channel", async ({ event, client, say }) => {
	if (event.channel === process.env.CHANNEL_ID) {
		say(`<${event.user}> has joind! say hi <U087PUWJP8X>`);
	}
});

await app.start();
