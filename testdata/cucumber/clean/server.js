// Static server for the e2e fixture: one page that says hello.
import { createServer } from "node:http"

createServer((_req, res) => {
  res.writeHead(200, { "content-type": "text/html" })
  res.end("<html><body><p id=\"greeting\">hello</p></body></html>")
}).listen(8198)
