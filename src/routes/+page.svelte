<script lang="ts">
	let badSubmit = $state(false);
	let goodSubmit = $state(false);

	async function doSubmit(evt: SubmitEvent) {
		evt.preventDefault();
		goodSubmit = true;
		try {
			const resp = fetch("/about", {
				method: "POST",
				body: new FormData(evt.target as HTMLFormElement)
			});
			alert("NOW THE FILE HAS TO BE BUFFERED IN MEMORY INSTEAD OF THE DOWNLOAD FILE.");
		} finally {
			goodSubmit = false;
		}
	}
</script>
<svelte:head>
	<title>About</title>
	<meta name="description" content="About this app" />
</svelte:head>

<div class="text-column">
	<h1>About this app</h1>

	<h2>Non-Functional:</h2>

	<form method='post' enctype="multipart/form-data" onsubmit={(e) => {
		badSubmit = true;
	}}>
		<label>File <input required id='file' name='file' type='file' /></label>
		<button>Submit</button>
	</form>

	<h2>Functional:</h2>

	<form method="post" enctype="multipart/form-data" onsubmit={doSubmit}>
		<label>File <input required id='file' name='file' type='file' /></label>
		<button disabled={badSubmit}>Submit</button>
	</form>
</div>
