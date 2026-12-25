import { once } from "node:events";
import { createServer } from "node:http";
import { withTemporary } from "./helpers.mjs";

export async function withServer(run) {
  const routes = new Map();
  const requests = [];
  const server = createServer((request, response) => {
    requests.push(request.url);
    const queue = routes.get(request.url) ?? [{ status: 404, body: "missing" }];
    const answer = queue.length > 1 ? queue.shift() : queue[0];
    if (answer.destroy) {
      request.socket.destroy();
      return;
    }
    response.writeHead(answer.status, { "content-type": "text/plain" });
    response.end(answer.body);
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const base = `http://127.0.0.1:${server.address().port}`;
  const serve = (url, ...answers) => routes.set(url, answers.map((answer) => (typeof answer === "string" ? { status: 200, body: answer } : answer)));
  try {
    await withTemporary((cache) => run({ base, serve, requests, cache }));
  } finally {
    server.closeAllConnections?.();
    server.close();
  }
}
