import { TwitterApi } from "twitter-api-v2";

const client = new TwitterApi({
  appKey: process.env.X_API_KEY,
  appSecret: process.env.X_API_SECRET,
  accessToken: process.env.X_ACCESS_TOKEN,
  accessSecret: process.env.X_ACCESS_SECRET,
});

async function main() {
  const text = "🚀 Daks bot is online!";
  await client.v2.tweet(text);
  console.log("Tweet sent!");
}

main().catch(console.error);
