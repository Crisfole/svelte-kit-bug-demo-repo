export async function POST({ request }) {
	const form = await request.formData();
	const file = form.get("file");
	if (!file) {
		return new Response("No file uploaded", { status: 422 });
	}
	if (typeof file === "string") {
		return new Response("file must be an uploaded file", { status: 422 });
	}
	if (file.type !== "image/svg+xml") {
		return new Response("file must be an SVG", { status: 422 });
	}

    const echoTransformer = new TransformStream({
        start() {},
        transform(chunk, controller) {
            controller.enqueue(chunk);
        }
    });

	return new Response(file.stream().pipeThrough(echoTransformer), {
		status: 200,
		headers: {
			"Content-Type": "image/svg+xml; charset=utf-8",
			"Content-Disposition": `attachment; filename="echoed-${file.name}"`,
		},
	});
}
