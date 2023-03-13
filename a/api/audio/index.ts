import http from "http";

export default async function handler(req, res) {
  // Set response headers for streaming
  res.setHeader("Content-Type", "audio/mpeg");
  res.setHeader("Transfer-Encoding", "chunked");
  res.setHeader("Cache-Control", "no-cache");
  console.log("INIT REQUEST")
  // Create outgoing request to third-party server
  const url = "http://138.68.170.142:3000/picasso_gbeatz.mp3";
  const request = http.get(url, (response) => {
    // Pipe response to client
    response.pipe(res);
  });

  // Handle errors
  request.on("error", (error) => {
    console.error(error);
    res.statusCode = 500;
    res.end();
  });
}