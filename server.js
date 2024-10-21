const PORT = 6969

Deno.serve({ port: PORT }, async req => {
    // get data
    const method = req.method
    const url = new URL(req.url)
    const path = url.pathname
    // deno-lint-ignore no-unused-vars
    const queryParams = url.searchParams

    console.log("Method: ", method)
    console.log("Path: ", path)
    // console.log("Query Parameters: ", queryParams)
    // console.log("Headers: ", req.headers)

    if (req.body) {
        const body = await req.text()
        console.log("Body: ", body)
    } else {
        console.log("Body: no body")
    }

    // serve index.html for default GET request
    if (path === "/" || path === "/home") {
        return sendFile("./wwwroot/index.html")
    }
    // handles all other GET requests
    if (await exists("./wwwroot/pages" + path + ".html")) {
        return sendFile("./wwwroot/pages" + path + ".html")
    }
    return sendFile("./404.html", "text/html")
})


// utility functions
async function sendFile(filepath, fileType) {
    if (fileType !== "text/html" &&
        fileType !== "text/css" &&
        fileType !== "application/javascript" &&
        fileType !== "application/json") {
        console.log("ERROR: unsoported file type")
        return
    }

    return new Response(await Deno.readFile(filepath), {
        headers: { "Content-Type": fileType }
    })
}

async function exists(filepath) {
    try {
        await Deno.stat(filepath);
        return true;
    } catch (error) {
        if (error instanceof Deno.errors.NotFound) {
            return false;
        } else {
            throw error;
        }
    }
};
