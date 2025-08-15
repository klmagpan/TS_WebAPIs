function fetchDataP() {
	return new Promise((resolve, reject) => {
		fetch('https://jsonplaceholder.typicode.com/posts/1')
			.then(response => {
				if (!response.ok) {
					throw new Error('Network response was not ok');
				}
				return response.json();
			})
			.then(data => {
				resolve(data);
			})
			.catch(error => {
				reject(error);
			});
	});
}

fetchDataP()
	.then(result => {
		console.log("Success: ", result);
	})
	.catch(error => {
		console.error("Error", "error");
	});