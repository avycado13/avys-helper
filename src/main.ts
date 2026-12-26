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
		say({
			blocks: [
				{
					type: "section",
					text: {
						type: "mrkdwn",
						text: `<@${event.user}> has joind! say hi <@U087PUWJP8X>`,
					},
				},
				{
					type: "actions",
					elements: [
						{
							type: "button",
							text: {
								type: "plain_text",
								text: "Say Hi!",
								emoji: true,
							},
							value: event.user,
							action_id: "say_hi",
						},
					],
				},
			],
		});
	}
});

app.event("member_left_channel", async ({ event, client, say }) => {
	if (event.channel === process.env.CHANNEL_ID) {
		say({
			blocks: [
				{
					type: "section",
					text: {
						type: "mrkdwn",
						text: `<@${event.user}> left! say bye`,
					},
				},
				{
					type: "actions",
					elements: [
						{
							type: "button",
							text: {
								type: "plain_text",
								text: "Say Bye",
								emoji: true,
							},
							value: event.user,
							action_id: "say_bye",
						},
					],
				},
			],
		});
	}
});

app.action("say_hi", async ({ ack, body, client }) => {
	await ack();

	if (body.type !== "block_actions") return;

	const userId = body.user.id;
	const thread_ts = body.message?.ts || "";
	await client.chat.postMessage({
		channel: process.env.CHANNEL_ID!,
		thread_ts,
		reply_broadcast: true,
		text: `<@${userId}> says hi! :hii:`,
	});
});

app.action("say_bye", async ({ ack, body, client }) => {
	await ack();

	if (body.type !== "block_actions") return;

	const userId = body.user.id;
	const thread_ts = body.message?.ts || "";
	await client.chat.postMessage({
		channel: process.env.CHANNEL_ID!,
		thread_ts,
		reply_broadcast: true,
		text: `<@${userId}> says bye! :byee:`,
	});
});

await app.start();
